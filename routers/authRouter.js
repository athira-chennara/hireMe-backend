const express = require("express");

// controllers
const {
	userLogin,
	userSignUp,
	companyLogin,
	companySignUp,
	getUserByID,
	getCompanyByID,
	getUserByIDAndUpdate,
	getUserExperienceByIDAndUpdate,
	getUserEducationByIDAndUpdate,
	deleteserExperienceByIDAndUpdate,
	deleteUserEducationByIDAndUpdate,
	deleteUserSkillByIDAndUpdate,
	getCompanyByIDAndUpdate,
} = require("../controllers/authController");

const authRouter = express.Router();
// user login amd signup
authRouter.post("/user/login", userLogin);
authRouter.post("/user/signUp", userSignUp);
// company login amd signup
authRouter.post("/company/login", companyLogin);
authRouter.post("/company/signUp", companySignUp);

// user by id CRED
authRouter.get("/user/:id", getUserByID);
authRouter.patch("/user/:id", getUserByIDAndUpdate);
authRouter.patch(
	"/user/:id/experience/:experienceId",
	getUserExperienceByIDAndUpdate,
);
authRouter.patch(
	"/user/:id/education/:educationId",
	getUserEducationByIDAndUpdate,
);
authRouter.delete(
	"/user/:id/experience/:experienceId",
	deleteserExperienceByIDAndUpdate,
);
authRouter.delete(
	"/user/:id/education/:educationId",
	deleteUserEducationByIDAndUpdate,
);
authRouter.delete("/user/:id/skills/:skill", deleteUserSkillByIDAndUpdate);

// user by id CRED
authRouter.get("/company/:id", getCompanyByID);
authRouter.patch("/company/:id", getCompanyByIDAndUpdate);
authRouter.patch(
	"/company/:id/experience/:experienceId",
	getUserExperienceByIDAndUpdate,
);
authRouter.patch(
	"/company/:id/education/:educationId",
	getUserEducationByIDAndUpdate,
);
authRouter.delete(
	"/company/:id/experience/:experienceId",
	deleteserExperienceByIDAndUpdate,
);
authRouter.delete(
	"/company/:id/education/:educationId",
	deleteUserEducationByIDAndUpdate,
);
authRouter.delete("/company/:id/skills/:skill", deleteUserSkillByIDAndUpdate);

module.exports = authRouter;
