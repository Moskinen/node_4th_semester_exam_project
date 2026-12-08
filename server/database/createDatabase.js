import db from "./connection.js"

const createMode = process.argv.includes('--create-database')

if (createMode) {
    db.exec("DROP TABLE IF EXISTS users;")
    db.exec("DROP TABLE IF EXISTS games;")
}

db.exec(
`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
    );
    
CREATE TABLE IF NOT EXISTS games (
 CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    puzzle_date TEXT NOT NULL,
    player1_id INTEGER NOT NULL REFERENCES users(id),
    player2_id INTEGER NOT NULL REFERENCES users(id),
    winner_id INTEGER REFERENCES users(id),
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`)

