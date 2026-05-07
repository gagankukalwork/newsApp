import express from "express";
import { getTopStories, getNewStories } from "../controllers/hnController.js";

const router = express.Router();

// Get top stories from Hacker News
router.get("/top", getTopStories);

// Get new stories from Hacker News
router.get("/new", getNewStories);

export default router;