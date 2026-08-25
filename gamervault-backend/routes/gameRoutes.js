// routes/gameRoutes.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// 1. NUOVA ROTTA: Cerca giochi per titolo (Per la modale AddGameModal)
// Risponde a: GET /api/games/search?q=Elden
router.get("/search", async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.json([]);
  }

  try {
    // Cerca nel database i giochi che contengono la stringa cercata (case-insensitive)
    const [games] = await db.query(
      "SELECT * FROM games WHERE title LIKE ? ORDER BY title ASC LIMIT 10",
      [`%${q}%`],
    );
    res.json(games);
  } catch (err) {
    console.error("Errore ricerca giochi:", err);
    res.status(500).json({ message: "Errore durante la ricerca dei giochi." });
  }
});

// 2. Ottieni tutti i giochi del catalogo (La tua rotta esistente)
router.get("/", async (req, res) => {
  try {
    const [games] = await db.query("SELECT * FROM games ORDER BY title ASC");
    res.json(games);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Errore nel recupero del catalogo giochi." });
  }
});

module.exports = router;
