const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../db/models/userSchema");
const Company = require("../db/models/companySchema");
const Application = require("../db/models/applicationSchema");

const JWTPRIVATEKEY = "jahdk,lkJOlhdkgdk,mfbapuofiutr7287p2whdb,an";

// signUp - user
exports.userSignUp = async (req, res) => {
	try {
		const { email, password } = req.body;

		// if user exist
		const isUserExist = await User.findOne({ email: email });

		if (isUserExist) {
			return res
				.status(400)
				.json({ error: true, message: "User already exist." });
		}

		// if new user next is password encryption for safety.
		const encryptedPassword = await bcrypt.hash(password, 2);

		const data = await User.create({
			...req.body,
			password: encryptedPassword,
		});

		return res.status(201).json({ message: "Account created successfully." });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// login - user
exports.userLogin = async (req, res) => {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ email: email });

		// if no user found
		if (!user) {
			return res.status(400).json({ error: true, message: "Invalid User." });
		}

		// if user password match
		const isPasswordMatch = await bcrypt.compare(password, user.password);

		if (!isPasswordMatch) {
			return res
				.status(400)
				.json({ error: true, message: "Incorrect password." });
		}

		// if user password matches next is tken generation.
		const newToken = await jwt.sign(
			{ id: user._id, role: user.role },
			JWTPRIVATEKEY,
			{ expiresIn: "12d" }, // if needed , to expire token
		);

		return res.status(200).json({ token: newToken, user });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

// signUp - company
exports.companySignUp = async (req, res) => {
	try {
		const { email, password } = req.body;

		// if user exist
		const isUserExist = await Company.findOne({ email: email });

		if (isUserExist) {
			return res
				.status(400)
				.json({ error: true, message: "Company already exist." });
		}

		// if new user next is password encryption for safety.
		const encryptedPassword = await bcrypt.hash(password, 2);

		const data = await Company.create({
			...req.body,
			password: encryptedPassword,
		});

		return res
			.status(201)
			.json({ message: "Company account created successfully." });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// login - company
exports.companyLogin = async (req, res) => {
	try {
		const { email, password } = req.body;

		const company = await Company.findOne({ email: email });

		// if no user found
		if (!company) {
			return res.status(400).json({ error: true, message: "Invalid User." });
		}

		// if user password match

		const isPasswordMatch = await bcrypt.compare(password, company.password);

		if (!isPasswordMatch) {
			return res
				.status(400)
				.json({ error: true, message: "Incorrect password." });
		}

		// if user password matches next is tken generation.
		const newToken = await jwt.sign(
			{ id: company._id, role: company.role },
			JWTPRIVATEKEY,
			{ expiresIn: "12d" }, // if needed , to expire token
		);

		return res.status(200).json({ token: newToken, company });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

// get user by id
exports.getUserByID = async (req, res) => {
	try {
		const { id } = req.params;
		const user = await User.findById(id);
		res.status(200).json(user);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// update user by id
exports.getUserByIDAndUpdate = async (req, res) => {
	try {
		const { body } = req;
		const { id } = req.params;
		const user = await User.findByIdAndUpdate(id, body);
		res.status(200).json(user);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// update user experience by id
exports.getUserExperienceByIDAndUpdate = async (req, res) => {
	try {
		const { id, experienceId } = req.params;
		const { company, role, years } = req.body;

		const updateData = {};
		if (company) updateData["experience.$.company"] = company;
		if (role) updateData["experience.$.role"] = role;
		if (years) updateData["experience.$.years"] = years;

		await User.updateOne(
			{
				_id: id,
				"experience._id": experienceId,
			},
			{
				$set: updateData,
			},
		);
		res.status(200).json({ message: "Experience updated" });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// update user education by id
exports.getUserEducationByIDAndUpdate = async (req, res) => {
	try {
		const { id, educationId } = req.params;
		const { course, college, year } = req.body;

		const updateData = {};
		if (course) updateData["education.$.course"] = course;
		if (college) updateData["education.$.college"] = college;
		if (year) updateData["education.$.year"] = year;

		await User.updateOne(
			{
				_id: id,
				"education._id": educationId,
			},
			{
				$set: updateData,
			},
		);
		res.status(200).json({ message: "Experience updated" });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// delete user experience by id
exports.deleteserExperienceByIDAndUpdate = async (req, res) => {
	try {
		const { id, experienceId } = req.params;

		await User.findByIdAndUpdate(
			id,
			{
				$pull: {
					experience: { _id: experienceId },
				},
			},
			{ new: true },
		);

		res.status(200).json({ message: "Experience deleted" });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// delete user education by id
exports.deleteUserEducationByIDAndUpdate = async (req, res) => {
	try {
		const { id, educationId } = req.params;
		await User.findByIdAndUpdate(
			id,
			{
				$pull: {
					education: { _id: educationId },
				},
			},
			{ new: true },
		);

		res.status(200).json({ message: "Education deleted" });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// delete user skills by id
exports.deleteUserSkillByIDAndUpdate = async (req, res) => {
	try {
		const { id, skill } = req.params;
		await User.findByIdAndUpdate(
			id,
			{
				$pull: {
					skills: skill,
				},
			},
			{ new: true },
		);

		res.status(200).json({ message: "Skill deleted" });
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};

// get company by id
exports.getCompanyByID = async (req, res) => {
	try {
		const { id } = req.params;
		const user = await Company.findById(id);
		res.status(200).json(user);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// update company by id
exports.getCompanyByIDAndUpdate = async (req, res) => {
	try {
		const { body } = req;
		const { id } = req.params;
		const user = await Company.findByIdAndUpdate(id, body);
		res.status(200).json(user);
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
// get applicant by company
exports.getCompanyByIDAndUpdate = async (req, res) => {
	exports.getApplicationsByJob = async (req, res) => {
		try {
			const { id } = req.params;
			const applications = await Application.findMAny({ company: id })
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
};
