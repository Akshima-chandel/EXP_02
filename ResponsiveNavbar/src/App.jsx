import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  CssBaseline,
  IconButton
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

function App() {
  return (
    <>
      {/* Normalizes CSS across browsers */}
      <CssBaseline />

      {/* ================= NAVBAR ================= */}
      <AppBar position="fixed">
        <Toolbar>
          {/* Menu icon (for mobile / responsiveness) */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          {/* App title */}
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Student Portal
          </Typography>

          {/* Navigation links */}
          <Button color="inherit">Home</Button>
          <Button color="inherit">Courses</Button>
          <Button color="inherit">Profile</Button>
          <Button color="inherit">Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Spacer to prevent content hiding behind AppBar */}
      <Toolbar />

      {/* ================= MAIN CONTENT ================= */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome to the Student Portal
        </Typography>

        <Typography variant="body1" color="text.secondary">
          This application demonstrates a responsive navigation bar using
          Material UI. The layout automatically adapts to different screen
          sizes and follows real-world React application design practices.
        </Typography>
      </Container>
    </>
  );
}

export default App;
