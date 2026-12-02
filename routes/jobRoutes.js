const express = require("express");
const {
  createJob,
  getAllJobs,
  getJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");
const router = express.Router();

// Job creation Route
router.route("/add").post(createJob);
// retrieving all jobs
router.route("/all-jobs").get(getAllJobs);
// retrieving a job by ID
router.route("/:id").get(getJob);
// Updating a job
router.route("/:id").patch(updateJob);
// delete job
router.route("/:id").delete(deleteJob);

module.exports = router;
