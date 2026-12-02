const express = require("express");
const protect = require("../middlewares/auth");
const {
  createJob,
  getAllJobs,
  getJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");
const router = express.Router();

router.use(protect);
// Job creation Route
router.route("/").post(createJob);
// retrieving all jobs
router.route("/").get(getAllJobs);
// retrieving a job by ID
router.route("/:id").get(getJob);
// Updating a job
router.route("/:id").patch(updateJob);
// delete job
router.route("/:id").delete(deleteJob);

module.exports = router;
