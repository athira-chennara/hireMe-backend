const mongoose = require("mongoose");

const JobSchema = mongoose.Schema(
	{
		jobTitle: {
			trim: true,
			type: "String",
			required: true,
		},
		jobDescription: {
			trim: true,
			type: "String",
			required: true,
		},
		responsibilities: {
			trim: true,
			type: "String",
			required: true,
		},
		niceToHave: {
			trim: true,
			type: "String",
			required: true,
		},
		requiredSkills: {
			trim: true,
			type: "String",
			required: true,
		},
		salaryRange: {},
		employmentType: {
			enum: ["Full-Time", "Part-Time", "Remote", "Internship", "Contract"],
			type: "String",
			required: true,
		},
		status: {
			trim: true,
			type: "String",
			enum: ["Live", "Closed"],
			default: "Live",
		},
		dueDate: {
			trim: true,
			type: "String",
			required: true,
		},
		jobOpenings: {
			trim: true,
			type: "String",
		},
		company: {
			trim: true,
			type: mongoose.Types.ObjectId,
			ref: "Company",
		},
	},
	{ timestamps: true },
);

const Job = mongoose.model("Job", JobSchema);

module.exports = Job;
