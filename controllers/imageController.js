exports.uploadImage = async (req, res) => {
	try {
		res.status(201).json({
			message: "Image Uploaded Successfully.",
			ulr: `http://localhost:3000/${req.file.filename}`,
		});
	} catch (error) {
		res.status(500).json({ error: true, message: error.message });
	}
};
