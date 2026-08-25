-- GamerVault Database Schema

-- 1. Tabella Utenti
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabella Catalogo Giochi (Cache locale API)
CREATE TABLE IF NOT EXISTS games (
  game_id INT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  cover_url TEXT,
  genre VARCHAR(100)
);

-- 3. Tabella Libreria Utente (Relazione Molti-a-Molti + Dati Personali)
CREATE TABLE IF NOT EXISTS user_games (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  game_id INT NOT NULL,
  platform VARCHAR(50) DEFAULT 'PC',
  status VARCHAR(50) DEFAULT 'IN_CORSO',
  rating INT DEFAULT 0,
  playtime_hours INT DEFAULT 0,
  notes TEXT,
  start_date DATE,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (game_id) REFERENCES games(game_id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_game (user_id, game_id)
);