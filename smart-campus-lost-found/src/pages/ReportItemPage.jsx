import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Stack,
  Alert,
  Snackbar,
} from "@mui/material";

function ReportItemPage() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    date: "",
    status: "Lost",
    contactInfo: "",
    image: null,
  });

  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      image: e.target.files[0] || null,
    }));
  };

  const handleSubmit = async () => {
    try {
      const formDataToSend = new FormData();

      formDataToSend.append("name", formData.name);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("location", formData.location);
      formDataToSend.append("date", formData.date);
      formDataToSend.append("status", formData.status);
      formDataToSend.append("contactInfo", formData.contactInfo);

      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await fetch("http://localhost:5000/items", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();
      console.log("SERVER RESPONSE:", data);

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit item");
      }

      setSuccessMessage(true);

      setFormData({
        name: "",
        description: "",
        location: "",
        date: "",
        status: "Lost",
        contactInfo: "",
        image: null,
      });
    } catch (error) {
      console.error("SUBMIT ERROR:", error);
      setErrorMessage(true);
    }
  };

  return (
    <Box sx={{ py: 6 }}>
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 5,
            border: "1px solid #E2E8F0",
          }}
        >
          <Typography variant="h4" sx={{ mb: 1 }}>
            Report an Item
          </Typography>

          <Typography variant="body1" sx={{ mb: 4, color: "text.secondary" }}>
            Fill in the information below to report a lost or found item on campus.
          </Typography>

          <Stack spacing={3}>
            <TextField
              label="Item Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={4}
              fullWidth
            />

            <TextField
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <TextField
              select
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="Lost">Lost</MenuItem>
              <MenuItem value="Found">Found</MenuItem>
            </TextField>

            <TextField
              label="Contact Info"
              name="contactInfo"
              value={formData.contactInfo}
              onChange={handleChange}
              fullWidth
              placeholder="Email or phone number"
            />

            <Button variant="outlined" component="label">
              Upload Image
              <input type="file" hidden onChange={handleImageChange} />
            </Button>

            <Button variant="contained" size="large" onClick={handleSubmit}>
              Submit Report
            </Button>
          </Stack>
        </Paper>

        <Snackbar
          open={successMessage}
          autoHideDuration={3000}
          onClose={() => setSuccessMessage(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
            Item submitted successfully!
          </Alert>
        </Snackbar>

        <Snackbar
          open={errorMessage}
          autoHideDuration={3000}
          onClose={() => setErrorMessage(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="error" variant="filled" sx={{ width: "100%" }}>
            Error submitting item. Please check all fields.
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

export default ReportItemPage;