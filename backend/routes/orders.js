const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

// Créer une intention de paiement et enregistrer la commande
router.post('/create-payment-intent', auth, async (req, res) => {
    try {
        const cart = await pool.query(
            `SELECT c.product_id, c.quantity, p.price, p.name
            FROM carts c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = $1`,
            [req.userId]
        );
        if (cart.rows.length === 0) {
            return res.status(400).json({ error: 'Panier vide' });
        }
        let total = 0;
        cart.rows.forEach(item => {
            total += item.price * item.quantity;
        });
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(total * 100),
            currency: 'eur',
            metadata: { userId: req.userId }
        });
        const order = await pool.query(
            'INSERT INTO orders (user_id, total, payment_intent_id) VALUES ($1, $2, $3) RETURNING id',
            [req.userId, total, paymentIntent.id]
        );
        for (let item of cart.rows) {
            await pool.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
                [order.rows[0].id, item.product_id, item.quantity, item.price]
            );
        }
        await pool.query('DELETE FROM carts WHERE user_id = $1', [req.userId]);
        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Webhook Stripe pour confirmer le paiement
router.post('/webhook', express.raw({type: 'application/json'}), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, sig, 'votre_webhook_secret');
    } catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object;
        await pool.query(
            'UPDATE orders SET status = $1 WHERE payment_intent_id = $2',
            ['payée', paymentIntent.id]
        );
    }
    res.json({received: true});
});

module.exports = router;