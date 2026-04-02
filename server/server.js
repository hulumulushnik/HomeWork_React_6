const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123456789",
  database: "smart_city",
});

app.get("/devices", (req, res) => {
  db.query("SELECT * FROM devices", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.post("/devices", (req, res) => {
  const { name, zone, type, description } = req.body;
  const query =
    'INSERT INTO devices (name, zone, type, status, description) VALUES (?, ?, ?, "Online", ?)';
  db.query(query, [name, zone, type, description], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body, status: "Online" });
  });
});

app.delete("/devices/:id", (req, res) => {
  db.query("DELETE FROM devices WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.sendStatus(200);
  });
});

app.patch("/devices/:id", (req, res) => {
  const { status } = req.body;
  db.query(
    "UPDATE devices SET status = ? WHERE id = ?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.sendStatus(200);
    },
  );
});

app.listen(5000, () => console.log("Server running on port 5000"));
