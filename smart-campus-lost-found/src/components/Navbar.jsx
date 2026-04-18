import { AppBar, Toolbar, Typography, Box, Button, Container } from "@mui/material";
import FindInPageIcon from "@mui/icons-material/FindInPage";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Report Item", path: "/report" },
    { label: "View Items", path: "/items" },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ px: "0 !important", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
            <FindInPageIcon sx={{ color: "primary.main" }} />
            <Typography
              variant="h6"
              sx={{ color: "text.primary", fontWeight: 700 }}
            >
              Smart Campus Lost & Found
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                variant={location.pathname === item.path ? "contained" : "text"}
                sx={{
                  color: location.pathname === item.path ? "#fff" : "text.primary",
                  borderRadius: 3,
                  px: 2,
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;