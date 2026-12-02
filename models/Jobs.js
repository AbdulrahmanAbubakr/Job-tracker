const mongoose = require("mongoose");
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
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Job", jobSchema);
