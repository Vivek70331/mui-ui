import React from "react";
import { Container, Typography, Button } from "@mui/material";

const HeroSection = () => {
  return (
    <Container style={{ padding: "80px 0", textAlign: "center" }}>
      <Typography variant="h3" gutterBottom>
        Welcome to a Modern UI Experience
      </Typography>
      <Typography variant="h6" color="text.secondary">
        Clean, responsive, and built with Material UI + Bootstrap
      </Typography>
      <Button variant="contained" color="primary" sx={{ mt: 3 }}>
        Get Started
      </Button>
    </Container>
  );
};

export default HeroSection;
