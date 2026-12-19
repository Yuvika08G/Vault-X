import { pool } from "../config/db.js";

// The frontend sends the logged-in user's id in the "x-user-id" header.
export async function requireUser(req, res, next) {
  const id = Number(req.headers["x-user-id"]);
  if (!id) return res.status(401).json({ message: "Please log in" });

  const [rows] = await pool.query("SELECT id, name, email FROM users WHERE id = ?", [id]);
  if (rows.length === 0) return res.status(401).json({ message: "Please log in" });

  req.user = rows[0];
  next();
}