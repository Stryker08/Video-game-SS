const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "tiger",
    port: 4955,
    password: "AGoodPassword",
    database: "minecraft_db"
  });
  
  db.connect((err) => {
    if (err) {
      console.error("Database connection failed:");
      console.error(err);
      process.exit(1);
    } else {
      console.log("Connected to MySQL!");
    }
  });

app.get("/players", (req, res) => {
    db.query("SELECT * FROM players", (err, results) => {
        console.log(results)
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.post("/players", (req, res) => {
  const { username, level, health } = req.body;
  db.query(
    "INSERT INTO players (username, level, health) VALUES (?, ?, ?)",
    [username, level, health],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Player created", id: result.insertId });
    }
  );
});


app.put("/players/:id", (req, res) => {
    const { username, level, health } = req.body;
  
    db.query(
      "UPDATE players SET username=?, level=?, health=? WHERE id=?",
      [username, level, health, req.params.id],
      (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Player updated" });
      }
    );
  });

  app.delete("/players/:id", (req, res) => {
    db.query(
      "DELETE FROM players WHERE id=?",
      [req.params.id],
      (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Player deleted" });
      }
    );
  });


app.listen(7455, () => {
  console.log("API running on port 3000");
});