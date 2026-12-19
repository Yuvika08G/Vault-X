import express from "express";
import { pool } from "../config/db.js";
import { requireUser } from "../middleware/currentUser.js";

const router = express.Router();

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim().toLowerCase();
  const password = req.body.password || "";

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  const [existing] = await pool.query("SELECT id FROM users WHERE LOWER(email) = ?", [email]);
  if (existing.length) {
    return res.status(409).json({ message: "An account with this email already exists" });
  }

  const [result] = await pool.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );

  res.status(201).json({ user: { id: result.insertId, name, email } });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const email = (req.body.email || "").trim().toLowerCase();
  const password = req.body.password || "";

  const [rows] = await pool.query(
    "SELECT id, name, email, password FROM users WHERE LOWER(email) = ?",
    [email]
  );

  if (!rows.length || rows[0].password !== password) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const { id, name, email: userEmail } = rows[0];
  res.json({ user: { id, name, email: userEmail } });
});

// GET /api/auth/me
router.get("/me", requireUser, (req, res) => {
  res.json({ user: req.user });
});

// PUT /api/auth/profile
router.put("/profile", requireUser, async (req, res) => {
  const name = (req.body.name || "").trim();
  if (!name) return res.status(400).json({ message: "Name is required" });

  if (req.body.password) {
    await pool.query("UPDATE users SET name = ?, password = ? WHERE id = ?", [
      name,
      req.body.password,
      req.user.id,
    ]);
  } else {
    await pool.query("UPDATE users SET name = ? WHERE id = ?", [name, req.user.id]);
  }

  res.json({ user: { id: req.user.id, name, email: req.user.email } });
});

export default router;