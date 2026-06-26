const express = require("express");
const app = express();
require("dotenv").config();

// Middleware to parse JSON
app.use(express.json());

// Import routes
const studentRoutes = require("./routes/students");

// Use routes
app.use("/students", studentRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});