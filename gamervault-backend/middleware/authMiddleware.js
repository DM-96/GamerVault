// middleware/authMiddleware.js (o middleware/auth.js)
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  // 1. Estrae l'header di autorizzazione (controlla sia minuscolo che maiuscolo)
  const authHeader =
    req.headers["authorization"] || req.headers["Authorization"];

  if (!authHeader) {
    return res.status(403).json({ message: "Accesso negato: Token mancante." });
  }

  // 2. Separa "Bearer" dallo stringone del token
  // Formato atteso: "Bearer eyJhbGciOi..."
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  if (!token) {
    return res.status(403).json({ message: "Formato del token non valido." });
  }

  try {
    // 3. Verifica il token usando la stessa chiave del Login
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "supersecretkey",
    );

    req.user = decoded; // Salva i dati dell'utente nella request
    next(); // Passa al controller successivo (/api/library)
  } catch (err) {
    console.error("Errore di verifica JWT:", err.message);
    return res.status(403).json({ message: "Token non valido o scaduto." });
  }
};
