import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { getGardens, createGarden, updateGarden } from "../controllers/gardenController.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getGardens);
router.post("/", createGarden);
router.put("/:id", updateGarden);

export default router;
