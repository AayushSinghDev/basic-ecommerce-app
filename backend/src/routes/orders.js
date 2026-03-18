const express = require('express');
const { pool } = require('../db');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Place order
router.post('/', auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { items } = req.body; // [{product_id, quantity}]
    if (!items?.length) return res.status(400).json({ error: 'No items in order' });

    let total = 0;
    const itemDetails = [];
    for (const item of items) {
      const p = await client.query('SELECT * FROM products WHERE id=$1', [item.product_id]);
      if (!p.rows.length) throw new Error(`Product ${item.product_id} not found`);
      if (p.rows[0].stock < item.quantity) throw new Error(`Insufficient stock for ${p.rows[0].name}`);
      total += p.rows[0].price * item.quantity;
      itemDetails.push({ ...item, price: p.rows[0].price });
    }

    const order = await client.query(
      'INSERT INTO orders (user_id, total_amount, status) VALUES ($1,$2,$3) RETURNING *',
      [req.user.id, total, 'placed']
    );
    const orderId = order.rows[0].id;

    for (const item of itemDetails) {
      await client.query(
        'INSERT INTO order_items (order_id,product_id,quantity,price) VALUES ($1,$2,$3,$4)',
        [orderId, item.product_id, item.quantity, item.price]
      );
      await client.query('UPDATE products SET stock=stock-$1 WHERE id=$2', [item.quantity, item.product_id]);
    }

    await client.query('COMMIT');
    res.status(201).json({ message: 'Order placed successfully!', order: order.rows[0] });
  } catch (e) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: e.message });
  } finally { client.release(); }
});

// Get user orders
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await pool.query(
      `SELECT o.*, json_agg(json_build_object('product_id',oi.product_id,'name',p.name,'quantity',oi.quantity,'price',oi.price)) as items
       FROM orders o JOIN order_items oi ON o.id=oi.order_id JOIN products p ON oi.product_id=p.id
       WHERE o.user_id=$1 GROUP BY o.id ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    res.json(orders.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Get all orders (admin)
router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
    const orders = await pool.query('SELECT o.*,u.name,u.email FROM orders o JOIN users u ON o.user_id=u.id ORDER BY o.created_at DESC');
    res.json(orders.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
