import pool from "../db.js";

export const addArticle = async (req, res) => {
  try {
    const { title, content } = req.body;
    const authorId = req.user.userId;

    // Validate input
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    // Insert article
    const result = await pool.query(
      "INSERT INTO articles (title, content, author_id) VALUES ($1, $2, $3) RETURNING *",
      [title, content, authorId]
    );

    res.status(201).json({ message: "Article added successfully", article: result.rows[0] });
  } catch (error) {
    console.error("Add article error:", error);
    res.status(500).json({ error: "Server error while adding article" });
  }
};

export const listArticles = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT articles.id, articles.title, articles.content, articles.created_at, users.username as author
      FROM articles
      JOIN users ON articles.author_id = users.id
      ORDER BY articles.created_at DESC
    `);

    res.json({ articles: result.rows });
  } catch (error) {
    console.error("List articles error:", error);
    res.status(500).json({ error: "Server error while fetching articles" });
  }
};