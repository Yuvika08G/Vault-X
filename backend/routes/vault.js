const vaultAuth = require("../middleware/vaultAuth");
const express = require("express");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const { pool } = require("../config/db");

const router = express.Router();
const scrypt = promisify(crypto.scrypt);

// POST /api/vault/setup
// Creates the main VaultX password (only once).
router.post("/setup", async (req, res) => {
  try {
    const { password } = req.body;

    if (!password || password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const [existing] = await pool.query(
      "SELECT id FROM vault_settings LIMIT 1"
    );

    if (existing.length > 0) {
      return res.status(409).json({
        message: "Vault password has already been created.",
      });
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const derivedKey = await scrypt(password, salt, 64);
    const passwordHash = `${salt}:${derivedKey.toString("hex")}`;

    await pool.query(
      "INSERT INTO vault_settings (password_hash) VALUES (?)",
      [passwordHash]
    );

    return res.status(201).json({
      message: "Vault password created successfully.",
    });
  } catch (error) {
    console.error("Vault setup error:", error.message);
    return res.status(500).json({
      message: "Unable to set up vault.",
    });
  }
});

// POST /api/vault/unlock
// Verifies the main VaultX password and creates a 15-minute session.
router.post("/unlock", async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        message: "Password is required.",
      });
    }

    const [rows] = await pool.query(
      "SELECT password_hash FROM vault_settings LIMIT 1"
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Vault password has not been set up yet.",
      });
    }

    const [salt, storedHash] = rows[0].password_hash.split(":");

    const derivedKey = await scrypt(password, salt, 64);
    const storedBuffer = Buffer.from(storedHash, "hex");

    if (
      storedBuffer.length !== derivedKey.length ||
      !crypto.timingSafeEqual(storedBuffer, derivedKey)
    ) {
      return res.status(401).json({
        message: "Incorrect vault password.",
      });
    }

    const token = jwt.sign(
      { purpose: "vault-access" },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    return res.status(200).json({
      message: "Vault unlocked successfully.",
      token,
      expiresIn: 900,
    });
  } catch (error) {
    console.error("Vault unlock error:", error.message);
    return res.status(500).json({
      message: "Unable to unlock vault.",
    });
  }
});
router.get("/test-protected", vaultAuth, (req, res) => {
  res.status(200).json({
    message: "Vault protection is working!",
  });
});
module.exports = router;
