import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Chip,
  TextField,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

function ViewItemsPage() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("FETCH ERROR:", err));
  }, []);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.contactInfo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ mb: 1 }}>
          Lost & Found Items
        </Typography>

        <Typography variant="body1" sx={{ mb: 4, color: "text.secondary" }}>
          Browse all reported items in the centralized campus system.
        </Typography>

        <TextField
          label="Search items"
          fullWidth
          sx={{ mb: 4 }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Grid container spacing={3}>
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <Grid item xs={12} md={6} lg={4} key={item.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: 5,
                    border: "1px solid #E2E8F0",
                    overflow: "hidden",
                  }}
                >
                  {item.image && (
                    <CardMedia
                      component="img"
                      height="200"
                      image={item.image}
                      alt={item.name}
                    />
                  )}

                  <CardContent sx={{ p: 3 }}>
                    <Chip
                      label={item.status}
                      color={item.status === "Lost" ? "warning" : "success"}
                      sx={{ mb: 2 }}
                    />

                    <Typography variant="h6" sx={{ mb: 1 }}>
                      {item.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", mb: 2 }}
                    >
                      {item.description}
                    </Typography>

                    <Typography variant="body2" sx={{ mb: 1 }}>
                      <strong>Location:</strong> {item.location}
                    </Typography>

                    <Typography variant="body2" sx={{ mb: 1 }}>
                      <strong>Date:</strong> {item.date}
                    </Typography>

                    <Typography variant="body2">
                      <strong>Contact:</strong> {item.contactInfo}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Typography>No items found</Typography>
          )}
        </Grid>
      </Container>
    </Box>
  );
}

export default ViewItemsPage;