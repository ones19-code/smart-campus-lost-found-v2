const express = require("express");
const cors = require("cors");
const multer = require("multer");
const multerS3 = require("multer-s3");
const { S3Client } = require("@aws-sdk/client-s3");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
const PORT = 5000;

// =========================
// AWS S3 config (SDK v3)
// =========================
const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});

// =========================
// Multer + S3
// =========================
const upload = multer({
  storage: multerS3({
    s3,
    bucket: process.env.AWS_BUCKET_NAME,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    key: function (req, file, cb) {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  }),
});

// =========================
// Middlewares
// =========================
app.use(cors());
app.use(express.json());

// =========================
// MySQL connection
// =========================
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

db.connect((err) => {
  if (err) {
    console.error("❌ DB connection failed:", err.message);
  } else {
    console.log("✅ Connected to AWS RDS MySQL!");
  }
});

// =========================
// Routes
// =========================
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/items", (req, res) => {
  const sql = "SELECT * FROM items ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("GET /items error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json(results);
  });
});

app.post("/items", upload.single("image"), (req, res) => {
  const { name, description, location, date, status, contactInfo } = req.body;
  const image = req.file ? req.file.location : null;

  if (!name || !description || !location || !date || !status || !contactInfo) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO items (name, description, location, date, status, contactInfo, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [name, description, location, date, status, contactInfo, image];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("POST /items error:", err);
      return res.status(500).json({ message: "Failed to save item" });
    }

    res.status(201).json({
      message: "Item added successfully",
      itemId: result.insertId,
      imageUrl: image,
    });
  });
});

// =========================
// Start server
// =========================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});