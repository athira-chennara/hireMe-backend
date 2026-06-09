const express = require("express");
const multer = require("multer");
const uniqid = require("uniqid");

const { uploadImage } = require("../controllers/imageController");

const imageRouter = express.Router();

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "public/");
	},
	filename: (req, file, cb) => {
		cb(null, `${uniqid()}-${file.originalname}`);
	},
});
const imageUpload = multer({ storage: storage });

imageRouter.post("/upload-image", imageUpload.single("image"), uploadImage);

module.exports = imageRouter;
