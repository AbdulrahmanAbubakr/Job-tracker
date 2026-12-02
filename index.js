require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const jobRoutes = require("./routes/jobRoutes");
const authRoutes = require("./routes/authRoutes");
app.use(cors());
app.use(express.json());

// APIS START
app.use("/api/jobs", jobRoutes);
app.use("/api/auth", authRoutes);

// APIS END

// error handler
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: Object.values(err.errors)
        .map((e) => e.message)
        .join(", "),
    });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID " });
  }
  console.error(err);
  res.status(500).json({ message: "Server Error" });
});

console.log("Connecting to MongoDB...");

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server on port ${process.env.PORT || 5000}`),
    );
  })
  .catch((err) => {
    console.error("Connection failed:", err.message);
    process.exit(1);
  });
