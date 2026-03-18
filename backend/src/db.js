const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });

const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) DEFAULT 'user',
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL,
      image_url VARCHAR(500),
      category VARCHAR(100),
      stock INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      total_amount DECIMAL(10,2) NOT NULL,
      status VARCHAR(50) DEFAULT 'placed',
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS order_items (
      id SERIAL PRIMARY KEY,
      order_id INTEGER REFERENCES orders(id),
      product_id INTEGER REFERENCES products(id),
      quantity INTEGER NOT NULL,
      price DECIMAL(10,2) NOT NULL
    );
    INSERT INTO products (name, description, price, image_url, category, stock)
    SELECT 'Wireless Headphones', 'Premium sound quality', 1499.00, 'https://via.placeholder.com/300', 'Electronics', 50
    WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);
    INSERT INTO products (name, description, price, image_url, category, stock)
    SELECT 'Running Shoes', 'Comfortable for all terrain', 2999.00, 'https://via.placeholder.com/300', 'Footwear', 30
    WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Running Shoes');
    INSERT INTO products (name, description, price, image_url, category, stock)
    SELECT 'Smart Watch', 'Track your fitness', 4999.00, 'https://via.placeholder.com/300', 'Electronics', 20
    WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Smart Watch');
    INSERT INTO products (name, description, price, image_url, category, stock)
    SELECT 'Backpack', 'Durable 30L backpack', 1299.00, 'https://via.placeholder.com/300', 'Bags', 40
    WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Backpack');
  `);
  console.log('Database initialized');
};

module.exports = { pool, initDB };
