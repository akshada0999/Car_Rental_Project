console.log("Starting server...");

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

// Initialize app
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',           
  password: 'root1234',       
  database: 'car_rental'  
});

db.connect(err => {
  if (err) {
    console.log(" Error connecting to DB:", err);
  } else {
    console.log(" Connected to MySQL Database!");
  }
});


// GET all cars
app.get('/cars', (req, res) => {
  const sql = "SELECT * FROM cars";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// ADD a car
app.post('/cars', (req, res) => {
  const { model, brand, year, rent_per_day } = req.body;
  const sql = "INSERT INTO cars (model, brand, year, rent_per_day) VALUES (?, ?, ?, ?)";
  db.query(sql, [model, brand, year, rent_per_day], (err, result) => {
    if (err) throw err;
    res.json({ message: "Car added successfully!" });
  });
});

// DELETE a car
app.delete('/cars/:id', (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM cars WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) throw err;
    res.json({ message: "Car deleted successfully!" });
  });
});

// Start server
app.listen(5000, () => {
  console.log(" Server running on http://localhost:5000");
});
