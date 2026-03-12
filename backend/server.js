require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const memberRoutes = require("./routes/memberRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/members", memberRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});