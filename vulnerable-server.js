// Deliberately vulnerable sample for code scanning testing.
const express = require("express");
const mysql = require("mysql");

const app = express();
const connection = mysql.createConnection({ host: "localhost", database: "shop" });

app.get("/customers", (req, res) => {
  const query = "SELECT * FROM customers WHERE name = '" + req.query.name + "'";
  connection.query(query, (err, rows) => {
    if (err) {
      res.status(500).send(err.message);
      return;
    }
    res.json(rows);
  });
});

app.get("/greeting", (req, res) => {
  res.send("<h1>Hello, " + req.query.name + "!</h1>");
});

app.listen(3000);
