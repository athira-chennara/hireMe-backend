const express = require("express");
const {
	getJobs,
	addJob,
	getJobByCompany,
	getJobById,
} = require("../controllers/JobController");

const jobRouter = express.Router();

jobRouter.get("/jobs", getJobs);
jobRouter.post("/add-job", addJob);
jobRouter.get("/job/:id", getJobById);
jobRouter.get("/job-by-company/:id", getJobByCompany);
// jobRouter.put("/job-update/:id");

module.exports = jobRouter;
