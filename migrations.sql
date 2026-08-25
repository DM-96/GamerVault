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

-- Popolamento iniziale del catalogo giochi per test (Seed Data)
INSERT INTO games (game_id, title, cover_url, genre) VALUES
(3328, 'The Witcher 3: Wild Hunt', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC9GOtUV78iTqqn1OuGK3KNc1z8hUxkFNr9BC6nwnjM57EuLj9adXYou0R&s=10', 'Action RPG'),
(58175, 'Elden Ring', 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/capsule_616x353.jpg?t=1784684281', 'Action RPG'),
(4200, 'Portal 2', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7HzaJ6KCNq0P53rQ83kQHGJfQZxLNhZ418cpuHpj6rg&s=10', 'Puzzle'),
(28, 'Red Dead Redemption 2', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRdb2u2h_zkpDI1XSCdE9KUP7Z7zxWc8OP-Mqq_y2KRg&s=10', 'Action'),
(13537, 'Half-Life 2', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwZJk58W68yo-wVVnmAeAt0rxB8smFtBOVsz2scQaVig&s=10', 'FPS'),
(5286, 'God of War', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDF551Zxajw7ZP43icJbot8ddRmfe32pZLyQfG4xKNPQ&s=10', 'Action')
ON DUPLICATE KEY UPDATE title=VALUES(title);