import db from "./connection.js"
import { hashPassword } from "../util/passwordUtil.js"

const createMode = process.argv.includes('--create-database')

if (createMode) {
    db.exec("DROP TABLE IF EXISTS users;")
    db.exec("DROP TABLE IF EXISTS games;")
}

db.exec(
`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
    );
    
CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    puzzle_date TEXT NOT NULL,
    player1_id INTEGER NOT NULL REFERENCES users(id),
    player2_id INTEGER NOT NULL REFERENCES users(id),
    winner_id INTEGER REFERENCES users(id),
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`)

if (createMode){
    db.prepare("INSERT INTO users (username, password) VALUES (?, ?)")
        .run('user1', await hashPassword('bingbong'))
}
