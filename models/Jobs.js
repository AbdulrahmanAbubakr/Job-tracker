const { timeStamp } = require("console");
const mongoose = require("mongoose");
const { type } = require("os");
const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company's name is required"],
      trim: true,
    },
    role: {
      type: String,
      required: [true, "The role name is required"],
      trim: true,
    },
    appliedDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["applied", "interview", "rejected", "offer"],
      default: "applied",
    },
    link: { type: String, trim: true },
    notes: { type: String, trim: true },
  },
  { timeStamp: true }
);

module.exports = mongoose.model("Job", jobSchema);
