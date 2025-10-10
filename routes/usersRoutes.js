import { Router } from "express";
import {
  getUsers,
  getUserById,
  saveUser,
  updateUser,
  deleteUser,
} from "../models/users.js";

const router = Router();

router.get("/", (req, res) => {
  res.json(getUsers());
});

router.get("/:id", (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

router.post("/", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "Missing fields" });
  const result = saveUser(name, email, password);
  res.status(201).json({ id: result.lastInsertRowid });
});

router.put("/:id", (req, res) => {
  const { name, email, password } = req.body;
  const result = updateUser(req.params.id, name, email, password);
  res.json({ updated: result.changes });
});

router.delete("/:id", (req, res) => {
  const result = deleteUser(req.params.id);
  res.json({ deleted: result.changes });
});

export default router;
