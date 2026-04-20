// login.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const con = require('./DB_Conn.js'); // Make sure this uses mysql2
const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const publicPath = path.join(__dirname, 'public');

// ---------------------- ROUTES ----------------------
// Root route
app.get('/', (req, res) => {
    res.redirect('/Home'); // or '/Login' if you want
});

// Home page
app.get('/Home', (req, res) => {
    res.sendFile(`${publicPath}/home.html`);
});

// Login page
app.get('/Login', (req, res) => {
    res.sendFile(`${publicPath}/login.html`);
});

// Registration page
app.get('/Registration', (req, res) => {
    res.sendFile(`${publicPath}/registration.html`);
});

// ---------------------- POST ROUTES ----------------------

// Registration form
app.post("/registrationForm", (req, res) => {
    const { name, age, gender, email, password } = req.body;

    const sql = `
        INSERT INTO register1 (name, age, gender, email, password) 
        VALUES (?, ?, ?, ?, ?)
    `;

    con.query(sql, [name, age, gender, email, password], (err, result) => {
        if (err) {
            console.error("Database insert error:", err);
            return res.status(500).send("Internal Server Error");
        }
        console.log("User registered successfully:", result.insertId);
        res.redirect('redirect.html'); // Make sure redirect.html exists in public folder
    });
});

// Login validation
app.post("/Loginvalidation", (req, res) => {
    const { email, password } = req.body;

    const sql = `
        SELECT * FROM register1 WHERE email = ? AND password = ?
    `;

    con.query(sql, [email, password], (err, result) => {
        if (err) {
            console.error("Database query error:", err);
            return res.status(500).send("Internal Server Error");
        }

        if (result.length > 0) {
            console.log(`Login successful for ${email}`);
            res.sendFile(`${publicPath}/home.html`);
        } else {
            console.log(`Login failed for ${email}`);
            res.status(401).send("Invalid email or password");
        }
    });
});

// ---------------------- START SERVER ----------------------
app.listen(9018, () => {
    console.log("Server running on http://localhost:9018");
});

