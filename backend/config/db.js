import dotenv from "dotenv";
dotenv.config();
import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "vaultx",
  waitForConnections: true,
  connectionLimit: 10,
});

// Adds a column only if the table doesn't have it yet (keeps old data safe)
async function ensureColumn(table, column, definition) {
  const [rows] = await pool.query(
    `SELECT COLUMN_NAME FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [table, column]
  );
  if (rows.length === 0) {
    await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
  }
}

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL UNIQUE,
      password VARCHAR(255) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS documents (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      document_name VARCHAR(255) NOT NULL,
      file_path VARCHAR(500) NOT NULL,
      file_type VARCHAR(20),
      file_size BIGINT DEFAULT 0,
      category VARCHAR(50) DEFAULT 'Other',
      expiry_date DATE NULL,
      is_favorite TINYINT(1) DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Older tables from earlier versions: add anything they're missing
  await ensureColumn("users", "password", "VARCHAR(255) NULL");
  await ensureColumn("users", "created_at", "TIMESTAMP DEFAULT CURRENT_TIMESTAMP");

  await ensureColumn("documents", "user_id", "INT NOT NULL DEFAULT 1");
  await ensureColumn("documents", "document_name", "VARCHAR(255) NOT NULL DEFAULT 'document'");
  await ensureColumn("documents", "file_path", "VARCHAR(500) NOT NULL DEFAULT ''");
  await ensureColumn("documents", "file_type", "VARCHAR(20)");
  await ensureColumn("documents", "file_size", "BIGINT DEFAULT 0");
  await ensureColumn("documents", "category", "VARCHAR(50) DEFAULT 'Other'");
  await ensureColumn("documents", "expiry_date", "DATE NULL");
  await ensureColumn("documents", "is_favorite", "TINYINT(1) DEFAULT 0");
  await ensureColumn("documents", "created_at", "TIMESTAMP DEFAULT CURRENT_TIMESTAMP");

  // If the old users table still has the bcrypt column, make it optional
  const [hashCol] = await pool.query(
    `SELECT 1 FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = 'password_hash'`
  );
  if (hashCol.length) {
    await pool.query("ALTER TABLE users MODIFY password_hash VARCHAR(255) NULL");
  }
}