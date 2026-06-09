const mongoose = require("mongoose");

const CompanySchema = mongoose.Schema(
	{
		companyName: {
			trim: true,
			type: "String",
			required: true,
		},
		email: {
			trim: true,
			unique: true,
			type: "String",
			required: true,
			lowercase: true,
		},
		password: {
			trim: true,
			type: "String",
			required: true,
		},
		role: {
			type: "String",
			enum: ["user", "recruiter"],
			default: "recruiter",
		},
		profileImage: {
			trim: true,
			type: "String",
		},
		numberOfEmployees: {
			type: "Number",
		},
		companyOverView: {
			trim: true,
			type: "String",
		},
		address: {
			trim: true,
			type: "String",
		},
		linkedin: {
			trim: true,
			type: "String",
		},
		website: {
			trim: true,
			type: "String",
		},
		foundedDate: {
			trim: true,
			type: "String",
		},
	},
	{ timestamps: true },
);

const Company = mongoose.model("Company", CompanySchema);

module.exports = Company;
