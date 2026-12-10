const fs = require('fs');

if (!fs.existsSync('company-api')) fs.mkdirSync('company-api');
process.chdir('company-api');

const packageJson = {
  name: "company-api",
  version: "1.0.0",
  main: "server.js",
  scripts: { start: "node server.js" },
  dependencies: {
    "express": "^4.18.2",
    "better-sqlite3": "^9.0.0",
    "morgan": "^1.10.0",
    "dotenv": "^16.3.1"
  }
};
fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));

// Создаём только шаблон конфигурации. Студент создаёт рабочий .env сам.
fs.writeFileSync('.env.example', `PORT=3000\nCOMPANY_NAME="ООО ТехноСофт"\n`);

// Стандартный .gitignore
fs.writeFileSync('.gitignore', `node_modules/\n.env\ncompany.db\n`);

const serverJs = `
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('company.db');
db.exec("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT, price REAL)");
db.exec("INSERT OR IGNORE INTO products (id, name, price) VALUES (1, 'Ноутбук', 75000), (2, 'Монитор', 25000), (3, 'Клавиатура', 3000)");

app.use(morgan('combined'));
app.use(express.json());

app.get('/', (req, res) => res.send('Company API is running'));

app.get('/api/products', (req, res) => {
  const rows = db.prepare('SELECT * FROM products').all();
  res.json({ status: 'ok', count: rows.length, data: rows });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));
`;
fs.writeFileSync('server.js', serverJs);

console.log('Проект company-api инициализирован.');
console.log('Далее выполните:');
console.log('  cd company-api');
console.log('  cp .env.example .env');
console.log('  npm install');
console.log('  node server.js');