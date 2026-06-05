import express from "express";
import { getDiagnoses, scanImage } from "../controllers/diagnosisController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getDiagnoses);
router.post("/scan", scanImage);

export default router;
