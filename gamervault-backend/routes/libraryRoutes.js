// routes/libraryRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const db = require("../config/db");

router.use(auth);

// GET /api/library - Recupera solo i giochi dell'utente connesso
router.get("/", async (req, res) => {
  try {
    const userId = req.user.id;

    const query = `
      SELECT 
        g.game_id,
        g.title,
        g.cover_url,
        g.genre,
        ug.platform,
        ug.status,
        ug.rating,
        ug.playtime_hours,
        ug.notes,
        ug.start_date,
        ug.added_at
      FROM user_games ug
      JOIN games g ON ug.game_id = g.game_id
      WHERE ug.user_id = ?
      ORDER BY ug.added_at DESC
    `;

    const [userGames] = await db.query(query, [userId]);
    res.json(userGames);
  } catch (err) {
    console.error("Errore recupero libreria:", err);
    res.status(500).json({ message: "Errore nel recupero della libreria." });
  }
});

// POST /api/library - Salva in 'games' e inserisce in 'user_games'
router.post("/", async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      game_id,
      title,
      cover_url,
      genre,
      platform,
      status,
      rating,
      playtime_hours,
      notes,
      start_date,
    } = req.body;

    // 1. Inserisce il gioco nella tabella generale 'games'
    const insertGameQuery = `
      INSERT INTO games (game_id, title, cover_url, genre)
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        title = VALUES(title), 
        cover_url = VALUES(cover_url),
        genre = VALUES(genre);
    `;

    await db.query(insertGameQuery, [
      game_id,
      title,
      cover_url || null,
      genre || null,
    ]);

    // 2. Salva la personalizzazione dell'utente in 'user_games'
    const insertUserGameQuery = `
      INSERT INTO user_games 
        (user_id, game_id, platform, status, rating, playtime_hours, notes, start_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        platform = VALUES(platform),
        status = VALUES(status), 
        rating = VALUES(rating),
        playtime_hours = VALUES(playtime_hours),
        notes = VALUES(notes),
        start_date = VALUES(start_date);
    `;

    await db.query(insertUserGameQuery, [
      userId,
      game_id,
      platform || "PC",
      status || "IN_CORSO",
      rating || 0,
      playtime_hours || 0,
      notes || null,
      start_date || null,
    ]);

    res.status(201).json({ message: "Gioco aggiunto alla libreria." });
  } catch (err) {
    console.error("Errore salvataggio gioco:", err);
    res.status(500).json({ message: "Errore durante il salvataggio." });
  }
});

// PUT /api/library/:id - Aggiorna il gioco per l'utente corrente
router.put("/:id", async (req, res) => {
  try {
    const userId = req.user.id;
    const gameId = req.params.id;
    const { status, rating, platform, playtime_hours, notes, start_date } =
      req.body;

    await db.query(
      `UPDATE user_games 
       SET status = ?, rating = ?, platform = ?, playtime_hours = ?, notes = ?, start_date = ? 
       WHERE user_id = ? AND game_id = ?`,
      [
        status,
        rating,
        platform || "PC",
        playtime_hours || 0,
        notes || null,
        start_date || null,
        userId,
        gameId,
      ],
    );

    res.json({ message: "Gioco aggiornato con successo." });
  } catch (err) {
    console.error("Errore aggiornamento gioco:", err);
    res.status(500).json({ message: "Errore durante l'aggiornamento." });
  }
});

// DELETE /api/library/:id - Rimuove il gioco solo dalla libreria dell'utente
router.delete("/:id", async (req, res) => {
  try {
    const userId = req.user.id;
    const gameId = req.params.id;

    await db.query("DELETE FROM user_games WHERE user_id = ? AND game_id = ?", [
      userId,
      gameId,
    ]);

    res.json({ message: "Gioco rimosso dalla libreria." });
  } catch (err) {
    console.error("Errore eliminazione gioco:", err);
    res.status(500).json({ message: "Errore durante l'eliminazione." });
  }
});

module.exports = router;
