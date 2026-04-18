const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

// Obtenir le panier de l'utilisateur connecté
router.get('/', auth, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT c.product_id, c.quantity, p.name, p.price, p.image_url
            FROM carts c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = $1`,
            [req.userId]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Ajouter un produit au panier
router.post('/', auth, async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const existing = await pool.query(
            'SELECT * FROM carts WHERE user_id = $1 AND product_id = $2',
            [req.userId, productId]
        );
        if (existing.rows.length > 0) {
            await pool.query(
                'UPDATE carts SET quantity = quantity + $1 WHERE user_id = $2 AND product_id = $3',
                [quantity, req.userId, productId]
            );
        } else {
            await pool.query(
                'INSERT INTO carts (user_id, product_id, quantity) VALUES ($1, $2, $3)',
                [req.userId, productId, quantity]
            );
        }
        res.status(201).json({ message: 'Produit ajouté au panier' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Supprimer un produit du panier
router.delete('/:productId', auth, async (req, res) => {
    try {
        await pool.query(
            'DELETE FROM carts WHERE user_id = $1 AND product_id = $2',
            [req.userId, req.params.productId]
        );
        res.json({ message: 'Produit retiré du panier' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;