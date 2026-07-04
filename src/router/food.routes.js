import express from "express";
import foodController from "../controllers/food.controller";
import authMiddleware from "../middlewares/auth.middleware";
import multer from "multer";
const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/", authMiddleware, upload.single("mama"), foodController);


