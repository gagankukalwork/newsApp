import express from "express";
import { addArticle, listArticles } from "../controllers/articleController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route - get all articles
router.get("/", listArticles);

// Protected route - add new article (requires JWT)
router.post("/", authMiddleware, addArticle);

export default router;