import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Grid,
} from "@mui/material";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import Inventory2Icon from "@mui/icons-material/Inventory2";

function HomePage() {
  const features = [
    {
      title: "Report Lost Items",
      description: "Submit details about missing personal belongings on campus.",
      icon: <ReportProblemIcon color="primary" sx={{ fontSize: 34 }} />,
    },
    {
      title: "Report Found Items",
      description: "Help others by registering objects found in university spaces.",
      icon: <Inventory2Icon color="primary" sx={{ fontSize: 34 }} />,
    },
    {
      title: "Search the Database",
      description: "Browse and search a centralized list of reported lost and found items.",
      icon: <SearchIcon color="primary" sx={{ fontSize: 34 }} />,
    },
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 8 },
            borderRadius: 6,
            background: "linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%)",
            border: "1px solid #E2E8F0",
            textAlign: "center",
            mb: 6,
          }}
        >
          <Typography variant="h3" sx={{ color: "text.primary", mb: 2 }}>
            Smart Campus Lost & Found System
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "text.secondary",
              maxWidth: 760,
              mx: "auto",
              mb: 4,
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            A centralized and cloud-based platform designed to help students and
            staff report, track, and recover lost or found items across campus.
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              component={Link}
              to="/report"
              variant="contained"
              size="large"
              sx={{ px: 4, py: 1.3 }}
            >
              Report an Item
            </Button>

            <Button
              component={Link}
              to="/items"
              variant="outlined"
              size="large"
              sx={{ px: 4, py: 1.3 }}
            >
              Browse Items
            </Button>
          </Stack>
        </Paper>

        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid item xs={12} md={4} key={feature.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 5,
                  border: "1px solid #E2E8F0",
                  height: "100%",
                }}
              >
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h5" sx={{ mb: 1.5, color: "text.primary" }}>
                  {feature.title}
                </Typography>
                <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default HomePage;