require("./db/index");

// external modules
const cors = require("cors");
const express = require("express");

// routers
const authRouter = require("./routers/authRouter");
const jobRouter = require("./routers/jobRouter");
const applicationRouter = require("./routers/applicationRouter");
const imageRouter = require("./routers/imageRouter");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

app.use("/api/", imageRouter);
app.use("/api/auth", authRouter);
app.use("/api/company", jobRouter);
app.use("/api", applicationRouter);

app.listen(3000, () => {
	console.log("App is running @ http://localhost:3000/");
});
