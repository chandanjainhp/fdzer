import "dotenv/config";
import connectDB from "./src/db/db.js";
import express from "express";
import app from './src/app.js'

const PORT = process.env.PORT || 8000
const startServer = async () => {
	try {
		await connectDB();

		app.listen(PORT, () => {
			console.log(`Server is running on http://localhost:${PORT}`);
		});
	} catch (error) {
		console.error("Failed to start server:", error);
		process.exit(1);
	}
};

startServer();
