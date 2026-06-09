const mongoose = require("mongoose");
const applicationSchema = mongoose.Schema(
	{
		job: {
			trim: true,
			type: mongoose.Types.ObjectId,
			ref: "Job",
		},
		applicant: {
			trim: true,
			type: mongoose.Types.ObjectId,
			ref: "User",
		},
		coverNote: {
			trim: true,
			type: "String",
		},
		status: {
			trim: true,
			type: "String",
			enum: ["Applied", "Reviewed", "Shortlisted", "Rejected"],
			default: "Applied",
		},
	},
	{ timestamps: true },
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
