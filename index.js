const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connect } = require("./config/database");
// Load env
dotenv.config();

// Initialize app
const app = express();
app.use(cors());
app.use(express.json());

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});


// Port
const PORT = process.env.PORT || 3000;

// Connect DB and start server
connect();
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
