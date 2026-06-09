const mongoose = require("mongoose");

const UserSchema = mongoose.Schema(
	{
		firstName: {
			trim: true,
			type: "String",
			required: true,
		},
		lastName: {
			trim: true,
			type: "String",
		},
		designation: {
			trim: true,
			type: "String",
		},
		email: {
			trim: true,
			unique: true,
			type: "String",
			required: true,
			lowercase: true,
		},
		phone: {
			trim: true,
			type: "String",
		},
		password: {
			trim: true,
			type: "String",
			required: true,
		},
		role: {
			type: "String",
			enum: ["user", "recruiter"],
			default: "user",
		},
		profileImage: {
			trim: true,
			type: "String",
		},
		resume: {
			trim: true,
			type: "String",
		},
		profileBio: {
			trim: true,
			type: "String",
		},
		address: {
			trim: true,
			type: "String",
		},
		skills: ["String"],
		education: [
			{
				course: "String",
				college: "String",
				year: "String",
			},
		],
		experience: [
			{
				company: "String",
				role: "String",
				years: "String",
			},
		],
		gitHub: {
			trim: true,
			type: "String",
		},
		linkedin: {
			trim: true,
			type: "String",
		},
	},
	{ timestamps: true },
);

const User = mongoose.model("User", UserSchema);

module.exports = User;
