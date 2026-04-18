const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const router = express.Router();

// Inscription
router.post('/register', async (req, res) => {
    try {
        const { email, password, nom } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO users (email, password, nom) VALUES ($1, $2, $3) RETURNING id, email, nom',
            [email, hashedPassword, nom]
        );
        const user = result.rows[0];
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
        res.json({ token, user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Connexion
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length === 0) return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
        const valid = await bcrypt.compare(password, user.rows[0].password);
        if (!valid) return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
        const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET);
        res.json({ token, user: { id: user.rows[0].id, email: user.rows[0].email, nom: user.rows[0].nom } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;