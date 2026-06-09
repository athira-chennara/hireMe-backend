const express = require("express");

const {
	getUserApplications,
	getApplicationsByJob,
	postUserApplication,
} = require("../controllers/applicationController");

const applicationRouter = express.Router();

applicationRouter.get("/user/all-applications/:id", getUserApplications);
applicationRouter.post("/user/application", postUserApplication);

applicationRouter.get("/job/applications", getApplicationsByJob);

module.exports = applicationRouter;
