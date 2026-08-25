// server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const gameRoutes = require("./routes/gameRoutes");
const libraryRoutes = require("./routes/libraryRoutes");

const app = express();

// Middleware globali
app.use(cors());
app.use(express.json());

// Registrazione dei prefissi delle API
app.use("/api/auth", authRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/library", libraryRoutes);

// Rotta base di verifica funzionamento server
app.get("/", (req, res) => {
  res.send("API GamerVault attive e funzionanti!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server in ascolto sulla porta ${PORT}`);
});
