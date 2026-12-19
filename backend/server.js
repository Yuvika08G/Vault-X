import express from "express";
import cors from "cors";
import { initDb } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import documentRoutes from "./routes/documents.js";

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler (must be last)
app.use((err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || "Server error";

  if (err.code === "LIMIT_FILE_SIZE") {
    status = 400;
    message = "File is too large (max 10 MB)";
  }

  if (status === 500) console.error(err);
  res.status(status).json({ message });
});

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`VaultX server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database setup failed:", err.message);
    process.exit(1);
  });