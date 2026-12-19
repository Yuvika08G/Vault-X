import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { pool } from "../config/db.js";
import { requireUser } from "../middleware/currentUser.js";

const router = express.Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

const ALLOWED_TYPES = {
  ".pdf": "PDF",
  ".doc": "DOC",
  ".docx": "DOCX",
  ".jpg": "JPG",
  ".jpeg": "JPG",
  ".png": "PNG",
};

// Each user's files go into their own folder: uploads/<userId>/
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(uploadsDir, String(req.user.id));
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_TYPES[ext]) {
      const err = new Error("Only PDF, DOC, DOCX, JPG and PNG files are allowed");
      err.status = 400;
      return cb(err);
    }
    cb(null, true);
  },
});

// Make sure a document belongs to the logged-in user
async function findOwned(id, userId) {
  const [rows] = await pool.query("SELECT * FROM documents WHERE id = ? AND user_id = ?", [
    id,
    userId,
  ]);
  return rows[0];
}

// GET /api/documents/stats  (dashboard numbers)
router.get("/stats", requireUser, async (req, res) => {
  const [[row]] = await pool.query(
    `SELECT
       COUNT(*) AS documents,
       COALESCE(SUM(is_favorite), 0) AS favorites,
       COALESCE(SUM(file_size), 0) AS storage,
       COALESCE(SUM(CASE WHEN expiry_date IS NOT NULL
                          AND expiry_date BETWEEN CURDATE() AND CURDATE() + INTERVAL 30 DAY
                         THEN 1 ELSE 0 END), 0) AS expiring
     FROM documents WHERE user_id = ?`,
    [req.user.id]
  );

  res.json({
    documents: Number(row.documents),
    favorites: Number(row.favorites),
    storage: Number(row.storage),
    expiring: Number(row.expiring),
  });
});

// GET /api/documents?search=&category=&favorites=1
router.get("/", requireUser, async (req, res) => {
  let sql = `SELECT id, document_name, file_type, file_size, category,
                    expiry_date, is_favorite, created_at
             FROM documents WHERE user_id = ?`;
  const params = [req.user.id];

  if (req.query.search) {
    sql += " AND document_name LIKE ?";
    params.push(`%${req.query.search}%`);
  }
  if (req.query.category && req.query.category !== "All") {
    sql += " AND category = ?";
    params.push(req.query.category);
  }
  if (req.query.favorites === "1") {
    sql += " AND is_favorite = 1";
  }

  sql += " ORDER BY created_at DESC";

  const [rows] = await pool.query(sql, params);
  res.json(rows);
});

// POST /api/documents  (upload)
router.post("/", requireUser, upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Please choose a file" });

  const ext = path.extname(req.file.originalname).toLowerCase();
  const originalName = Buffer.from(req.file.originalname, "latin1").toString("utf8");
  const category = req.body.category || "Other";
  const expiry = req.body.expiry_date || null;

  // Stored relative to the uploads folder, e.g. "3/1734600000-abc.pdf"
  const filePath = `${req.user.id}/${req.file.filename}`;

  const [result] = await pool.query(
    `INSERT INTO documents
       (user_id, document_name, file_path, file_type, file_size, category, expiry_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [req.user.id, originalName, filePath, ALLOWED_TYPES[ext], req.file.size, category, expiry]
  );

  res.status(201).json({ id: result.insertId, message: "Document uploaded" });
});

// GET /api/documents/:id/download
router.get("/:id/download", requireUser, async (req, res) => {
  const doc = await findOwned(req.params.id, req.user.id);
  if (!doc) return res.status(404).json({ message: "Document not found" });

  const fullPath = path.join(uploadsDir, doc.file_path);
  res.download(fullPath, doc.document_name, (err) => {
    if (err && !res.headersSent) {
      res.status(404).json({ message: "File is missing from storage" });
    }
  });
});

// PATCH /api/documents/:id/favorite
router.patch("/:id/favorite", requireUser, async (req, res) => {
  const doc = await findOwned(req.params.id, req.user.id);
  if (!doc) return res.status(404).json({ message: "Document not found" });

  const newValue = doc.is_favorite ? 0 : 1;
  await pool.query("UPDATE documents SET is_favorite = ? WHERE id = ?", [newValue, doc.id]);
  res.json({ id: doc.id, is_favorite: newValue });
});

// DELETE /api/documents/:id
router.delete("/:id", requireUser, async (req, res) => {
  const doc = await findOwned(req.params.id, req.user.id);
  if (!doc) return res.status(404).json({ message: "Document not found" });

  await fs.promises.rm(path.join(uploadsDir, doc.file_path), { force: true });
  await pool.query("DELETE FROM documents WHERE id = ?", [doc.id]);
  res.json({ message: "Document deleted" });
});

export default router;