const Job = require("../db/models/jobSchema");

exports.getJobs = async (req, res) => {
	try {
		const jobs = await Job.find().populate("company");
		res.status(200).json(jobs);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

exports.getJobByCompany = async (req, res) => {
	try {
		const { id } = req.params;
		const jobs = await Job.find({ company: id });
		res.status(200).json(jobs);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

exports.getJobById = async (req, res) => {
	try {
		const { id } = req.params;
		const jobs = await Job.findById(id);
		res.status(200).json(jobs);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

exports.addJob = async (req, res) => {
	try {
		const { body } = req;
		const job = await Job.create(body);
		res.status(200).json({ message: "Job added successfully.", job });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
