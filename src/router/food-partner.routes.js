import express from "express";
import foodPartnerController from "../controllers/food-partner.controller";
import { authUserMiddleware } from "../middlewares/auth.middleware";

const router = express.Router();

router.get(
  "/:id",
  authUserMiddleware.authUserMiddleware,
  foodPartnerController.getFoodPartnerById,
);

export default router;
