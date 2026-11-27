const Database = require('better-sqlite3');
const path = require('path');

const caminhoBanco = path.join(__dirname, 'produtos.db');

const db = new Database(caminhoBanco);

db.exec(`
    CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        preco REAL NOT NULL
    )
`);

module.exports = db;