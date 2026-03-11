const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const memberRoutes = require("./routes/memberRoutes")

const app = express()

app.use(cors())
app.use(express.json())

// IMPORTANT
app.use("/api", memberRoutes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT)
})