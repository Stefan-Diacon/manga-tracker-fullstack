const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./manga.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Connected to SQLite database.");
  }
});

// Create table

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS manga (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      currentChapter INTEGER,
      status TEXT
    )
  `);
});

module.exports = db;