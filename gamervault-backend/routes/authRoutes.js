// authRoutes.js
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const authenticateToken = require("../middleware/authMiddleware");

// 1. REGISTRAZIONE
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ message: "Compila tutti i campi obbligatori." });
  }

  try {
    // Verifica se utente o email esistono già
    const [existing] = await db.query(
      "SELECT * FROM users WHERE email = ? OR username = ?",
      [email, username],
    );
    if (existing.length > 0) {
      return res.status(400).json({ message: "Username o Email già in uso." });
    }

    // Cifratura password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Inserimento utente
    const [result] = await db.query(
      "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
      [username, email, hashedPassword],
    );

    res.status(201).json({
      message: "Utente registrato con successo!",
      userId: result.insertId,
    });
  } catch (error) {
    console.error("ERRORE REGISTER:", error);

    res
      .status(500)
      .json({
        message: "Errore del server durante la registrazione.",
        error: error.message,
      });
  }
});

// 2. LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Cerca utente
    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    if (users.length === 0) {
      return res.status(400).json({ message: "Credenziali non valide." });
    }

    const user = users[0];

    // Verifica password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "Credenziali non valide." });
    }

    // Generazione JWT Token (valido 24h)
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET || "supersecretkey",
      { expiresIn: "24h" },
    );

    res.json({
      message: "Login effettuato con successo!",
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: "Errore durante il login.", error });
  }
});

// 3. RECUPERA PROFILO UTENTE (Rotta Protetta)
router.get("/me", authenticateToken, async (req, res) => {
  try {
    const [users] = await db.query(
      "SELECT id, username, email, created_at FROM users WHERE id = ?",
      [req.user.id],
    );
    if (users.length === 0)
      return res.status(404).json({ message: "Utente non trovato." });

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: "Errore durante il recupero profilo." });
  }
});

module.exports = router;
