// src/components/Header.js
import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";

const Header = () => {
  return (
    <AppBar position="fixed" sx={{ backgroundColor: "#1976d2", boxShadow: 3 }}>
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <img
            src="/logo.png"   // transparent logo in public folder
            alt="Gym Logo"
            style={{ height: 45, backgroundColor: "transparent", padding: 0, margin: 0 }}
          />
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "#fff" }}>
            Gym Management System
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;