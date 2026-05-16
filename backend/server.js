const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// GET ALL MANGA
app.get("/manga", (req, res) => {
  db.all("SELECT * FROM manga", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    res.json(rows);
  });
});

// ADD NEW MANGA
app.post("/manga", (req, res) => {
  const { title, currentChapter, status } = req.body;

  db.run(
    `INSERT INTO manga (title, currentChapter, status)
     VALUES (?, ?, ?)`,
    [title, currentChapter, status],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      res.json({
        id: this.lastID,
        title,
        currentChapter,
        status,
      });
    }
  );
});

// UPDATE MANGA
app.put("/manga/:id", (req, res) => {
  const { id } = req.params;
  const { title, currentChapter, status } = req.body;

  db.run(
    `UPDATE manga
     SET title = ?, currentChapter = ?, status = ?
     WHERE id = ?`,
    [title, currentChapter, status, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      res.json({ success: true });
    }
  );
});

app.delete("/manga/:id", (req, res) => {
  const { id } = req.params;

  db.run(
    "DELETE FROM manga WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        res.status(500).json({
          error: err.message,
        });

        return;
      }

      res.json({
        success: true,
      });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});