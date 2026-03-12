// src/App.js

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  ThemeProvider,
  Avatar,
  IconButton,
} from "@mui/material";

import theme from "./theme/theme";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import PaymentIcon from "@mui/icons-material/Payment";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import NotificationsIcon from "@mui/icons-material/Notifications";

const drawerWidth = 220;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Router>
        <Box sx={{ display: "flex" }}>
          {/* ---------------- HEADER ---------------- */}

          <AppBar
            position="fixed"
            sx={{
              zIndex: 1201,
              background: "#020617",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Toolbar>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>
                Gym Management System
              </Typography>

              <IconButton color="inherit">
                <NotificationsIcon />
              </IconButton>

              <Avatar sx={{ ml: 2 }}>V</Avatar>
            </Toolbar>
          </AppBar>

          {/* ---------------- SIDEBAR ---------------- */}

          <Drawer
            variant="permanent"
            sx={{
              width: drawerWidth,
              flexShrink: 0,
              [`& .MuiDrawer-paper`]: {
                width: drawerWidth,
                boxSizing: "border-box",
                marginTop: "64px",
                background: "#020617",
                color: "white",
                borderRight: "1px solid rgba(255,255,255,0.08)",
              },
            }}
          >
            <List>
              <ListItem disablePadding>
                <ListItemButton component={Link} to="/">
                  <ListItemIcon sx={{ color: "#94a3b8" }}>
                    <DashboardIcon />
                  </ListItemIcon>
                  <ListItemText primary="Dashboard" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to="/members">
                  <ListItemIcon sx={{ color: "#94a3b8" }}>
                    <PeopleIcon />
                  </ListItemIcon>
                  <ListItemText primary="Members" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to="/plans">
                  <ListItemIcon sx={{ color: "#94a3b8" }}>
                    <FitnessCenterIcon />
                  </ListItemIcon>
                  <ListItemText primary="Plans" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to="/payments">
                  <ListItemIcon sx={{ color: "#94a3b8" }}>
                    <PaymentIcon />
                  </ListItemIcon>
                  <ListItemText primary="Payments" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton component={Link} to="/attendance">
                  <ListItemIcon sx={{ color: "#94a3b8" }}>
                    <EventAvailableIcon />
                  </ListItemIcon>
                  <ListItemText primary="Attendance" />
                </ListItemButton>
              </ListItem>
            </List>
          </Drawer>

          {/* ---------------- MAIN CONTENT ---------------- */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            marginTop: "70px",
            background: "#020617",
            minHeight: "100vh"
          }}
        >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/members" element={<Members />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
