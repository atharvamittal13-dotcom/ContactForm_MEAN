// db_query.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db.sqlite');


db.all('SELECT * FROM contacts ORDER BY id DESC', [], (err, rows) => {
    if (err) return console.error(err.message);
    console.log('Contacts in DB:', rows);
    db.close();
});