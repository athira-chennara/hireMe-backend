const Application = require("../db/models/applicationSchema");

exports.getUserApplications = async (req, res) => {
	try {
		const { id } = req.params;
		const applications = await Application.find({ applicant: id })
			.populate({
				path: "job",
				populate: {
					path: "company",
				},
			})
			.sort({ createdAt: -1 });

		res.status(200).json(applications);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

exports.getApplicationsByJob = async (req, res) => {
	try {
		const { id } = req.params;
		const applications = await Application.findMAny({ job: id }).populate(
			"job",
		);

		res.status(200).json(applications);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

// job apply controller
exports.postUserApplication = async (req, res) => {
	try {
		const { body } = req;
		const { job, applicant } = req.body;

		const alreadyApplied = await Application.findOne({
			job,
			applicant,
		});

		if (alreadyApplied) {
			return res.status(400).json({
				message: "Already applied for this job",
			});
		}

		await Application.create(body);
		res.status(200).json({ message: "Job Applaied Successfully.", body });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
