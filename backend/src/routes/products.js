const express = require('express');
const { pool } = require('../db');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = 'SELECT * FROM products';
    let params = [];
    if (category && search) {
      query += ' WHERE category=$1 AND name ILIKE $2';
      params = [category, `%${search}%`];
    } else if (category) {
      query += ' WHERE category=$1'; params = [category];
    } else if (search) {
      query += ' WHERE name ILIKE $1'; params = [`%${search}%`];
    }
    query += ' ORDER BY created_at DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products WHERE id=$1', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json(result.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Create product (admin)
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, description, price, image_url, category, stock } = req.body;
    const result = await pool.query(
      'INSERT INTO products (name,description,price,image_url,category,stock) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [name, description, price, image_url, category, stock]
    );
    res.status(201).json(result.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Update product (admin)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { name, description, price, image_url, category, stock } = req.body;
    const result = await pool.query(
      'UPDATE products SET name=$1,description=$2,price=$3,image_url=$4,category=$5,stock=$6 WHERE id=$7 RETURNING *',
      [name, description, price, image_url, category, stock, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Delete product (admin)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    await pool.query('DELETE FROM products WHERE id=$1', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
