const Job = require("../models/Jobs");

// Job creation
const createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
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
const updateJob = async (req, res, next) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body);
    if (!updatedJob)
      return res.status(404).json({ message: "The Job is not found" });
    res
      .status(200)
      .json({ updateJob, message: "resource updated successfully" });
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
