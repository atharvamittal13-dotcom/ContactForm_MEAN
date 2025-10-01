// server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 3000;
const DBSOURCE = 'db.sqlite';


app.use(cors());
app.use(express.json()); // parse JSON bodies

// open database
const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error('Could not open database', err.message);
    process.exit(1);
  } else {
    console.log('Connected to SQLite database:', DBSOURCE);
  }
});


// Create tables if they do not exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  db.run(`
    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT,
      answer TEXT
    )
  `);
  
  // Insert a couple of default FAQs if table empty
  db.get('SELECT COUNT(*) AS count FROM faqs', (err, row) => {
    if (!err && row.count === 0) {
      const insert = 'INSERT INTO faqs (question, answer) VALUES (?, ?)';
      db.run(insert, ['How can I contact you?', 'Use the contact form on this site.']);
      db.run(insert, ['Is this a sample project?', 'Yes — it demonstrates a simple MEAN-style app.']);
      console.log('Inserted default FAQ rows');
    }
  });
});

// Routes
app.get('/', (req, res) => {
  res.send('Backend server is running');
});

app.get('/api/faqs', (req, res) => {
  db.all('SELECT * FROM faqs', [], (err, rows) => {
    if (err){
      return res.status(500).json({ error: err.message });
    }
    else {
      res.json({ data: rows });
    }
  });
});

app.post('/api/contacts', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'name, email and message are required' });
    }
    const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
    const params = [name, email, message];
    db.run(sql, params, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID });
    });
    
});


// Admin/testing route to view contacts
app.get('/api/contacts', (req, res) => {
    const sql = 'SELECT * FROM contacts ORDER BY id DESC';
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ data: rows });
    });
});

app.listen(PORT, () => {
   console.log(`Server running on http://localhost:${PORT}`);
});