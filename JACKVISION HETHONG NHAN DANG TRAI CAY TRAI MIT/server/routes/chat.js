import express from "express";
import { getChatSessions, sendMessage } from "../controllers/chatController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/sessions", getChatSessions);
router.post("/message", sendMessage);

export default router;
