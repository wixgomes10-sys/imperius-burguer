const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/api/products', (req, res) => {
    db.query("SELECT * FROM products WHERE active = 1", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.post('/api/orders', (req, res) => {
    const { customer_name, address, delivery_type, payment_method, total, items } = req.body;

    db.query(
        "INSERT INTO orders (customer_name, address, delivery_type, payment_method, total) VALUES (?, ?, ?, ?, ?)",
        [customer_name, address, delivery_type, payment_method, total],
        (err, result) => {
            if (err) return res.status(500).json(err);

            const orderId = result.insertId;

            items.forEach(item => {
                db.query(
                    "INSERT INTO order_items (order_id, product_id, quantity) VALUES (?, ?, ?)",
                    [orderId, item.product_id, item.quantity]
                );
            });

            res.json({ message: "Pedido criado!", orderId });
        }
    );
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor rodando...");
});