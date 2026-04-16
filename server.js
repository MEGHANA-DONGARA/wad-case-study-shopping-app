const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "MEGHANA_1842",
  database: "shopping_db"
});

db.connect(err => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// GET products
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) res.send(err);
    else res.send(result);
  });
});

// ADD product
app.post("/add-product", (req, res) => {
  const { name, price, image } = req.body;

  const sql = "INSERT INTO products (name, price, image) VALUES (?, ?, ?)";

  db.query(sql, [name, price, image], (err, result) => {
    if (err) res.send(err);
    else res.send("Product Added");
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});