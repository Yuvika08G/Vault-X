
const express = require("express");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const { pool } = require("../config/db");

const router = express.Router();
const scryptAsync = promisify(crypto.scrypt);

// Hash password securely
async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = await scryptAsync(password, salt, 64);

  return `${salt}:${derivedKey.toString("hex")}`;
}

// Verify password
async function verifyPassword(password, storedHash) {
  const [salt, key] = storedHash.split(":");

  if (!salt || !key) return false;

  const derivedKey = await scryptAsync(password, salt, 64);
  const storedKeyBuffer = Buffer.from(key, "hex");

  return (
    storedKeyBuffer.length === derivedKey.length &&
    crypto.timingSafeEqual(storedKeyBuffer, derivedKey)
  );
}

// Generate JWT
function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

// REGISTER API
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address."
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long."
      });
    }

    const [existingUsers] = await pool.execute(
      "SELECT id FROM users WHERE email = ?",
      [normalizedEmail]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: "Email is already registered."
      });
    }

    const passwordHash = await hashPassword(password);

    const [result] = await pool.execute(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      [name.trim(), normalizedEmail, passwordHash]
    );

    const user = {
      id: result.insertId,
      name: name.trim(),
      email: normalizedEmail
    };

    const token = generateToken(user);

    return res.status(201).json({
      message: "Registration successful!",
      token,
      user
    });

  } catch (error) {
    console.error("Registration error:", error.message);

    return res.status(500).json({
      message: "Registration failed."
    });
  }
});

// LOGIN API
router.post("/login", async (req, res) => {
  try {
    console.log("\n--- LOGIN REQUEST RECEIVED ---");

    const { email, password } = req.body;

    if (!email || !password) {
      console.log("Email or password missing");

      return res.status(400).json({
        message: "Email and password are required."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    console.log("Frontend login email:", normalizedEmail);

    const [users] = await pool.execute(
      "SELECT id, name, email, password_hash FROM users WHERE email = ?",
      [normalizedEmail]
    );

    console.log("User found:", users.length > 0);

    if (users.length === 0) {
      console.log("No matching user found");

      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const user = users[0];

    const passwordIsValid = await verifyPassword(
      password,
      user.password_hash
    );

    console.log("Password verification:", passwordIsValid);

    if (!passwordIsValid) {
      console.log("Password does not match");

      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const token = generateToken(user);

    console.log("Login successful for:", normalizedEmail);
    console.log("--- LOGIN REQUEST COMPLETED ---\n");

    return res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      message: "Login failed."
    });
  }
});

module.exports = router;
