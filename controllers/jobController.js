const Job = require("../models/Jobs");

// Job creation
const createJob = async (req, res, next) => {
  try {
    const { company, role, appliedDate, status, link, notes } = req.body;
    const job = await Job.create({
      company,
      role,
      appliedDate,
      status,
      link,
      notes,
    });
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
};

// retrieving all jobs
const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find();
    res.status(200).json({ jobs, message: "All jobs retrieved" });
  } catch (err) {
    next(err);
  }
};

// retrieving a job by ID
const getJob = async (req, res, next) => {
  try {
    const aJob = await Job.findById(req.params.id);
    if (!aJob) return res.status(404).json({ message: "The Job is not found" });
    res.status(200).json(aJob);
  } catch (err) {
    next(err);
  }
};
// Updating job
const ALLOWED = ["company", "role", "appliedDate", "status", "link", "notes"];
const updateJob = async (req, res, next) => {
  try {
    const updates = {};
    for (const key of ALLOWED) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );
    if (!updatedJob)
      return res.status(404).json({ message: "The Job is not found" });
    res
      .status(200)
      .json({ job: updatedJob, message: "resource updated successfully" });
  } catch (err) {
    next(err);
  }
};

// Deleting Job
const deleteJob = async (req, res, next) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);
    if (!deletedJob)
      return res.status(404).json({ message: "The job is not found" });
    res.status(200).json({ deletedJob, message: "Deleted successfully " });
  } catch (err) {
    next(err);
  }
};

module.exports = { createJob, getAllJobs, getJob, updateJob, deleteJob };
