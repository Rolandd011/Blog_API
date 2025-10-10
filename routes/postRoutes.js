import { Router } from "express";
import {
  getPosts,
  getPostById,
  savePost,
  updatePost,
  deletePost,
} from "../models/posts.js";

const router = Router();

// GET all posts
router.get("/", (req, res) => {
  res.json(getPosts());
});

// GET post by ID
router.get("/:id", (req, res) => {
  const post = getPostById(req.params.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// POST new post
router.post("/", (req, res) => {
  const { userId, title, content } = req.body;
  if (!userId || !title || !content)
    return res.status(400).json({ error: "Missing fields" });
  const result = savePost(userId, title, content);
  res.status(201).json({ id: result.lastInsertRowid });
});

// PUT update post
router.put("/:id", (req, res) => {
  const { userId, title, content } = req.body;
  const result = updatePost(req.params.id, userId, title, content);
  res.json({ updated: result.changes });
});

// DELETE post
router.delete("/:id", (req, res) => {
  const result = deletePost(req.params.id);
  res.json({ deleted: result.changes });
});

export default router;
