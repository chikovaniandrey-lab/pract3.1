require('dotenv').config();
const initSqlJs = require('sql.js');
const express = require('express');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

initSqlJs().then(SQL => {
  const db = new SQL.Database();
  db.run("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT, price REAL)");
  db.run("INSERT OR IGNORE INTO products (id, name, price) VALUES (1, 'Ноутбук', 75000), (2, 'Монитор', 25000), (3, 'Клавиатура', 3000)");

  app.use(morgan('combined'));
  app.use(express.json());

  app.get('/', (req, res) => res.send('Company API is running'));

  app.get('/api/products', (req, res) => {
    const result = db.exec("SELECT * FROM products");
    const rows = result[0].values.map(row => ({
      id: row[0],
      name: row[1],
      price: row[2]
    }));
    res.json({ status: 'ok', count: rows.length, data: rows });
  });

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
