const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'ecommerce.db'));

// Initialize database tables
db.serialize(() => {
  // Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    image TEXT,
    description TEXT
  )`);

  // Cart table
  db.run(`CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productId INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (productId) REFERENCES products (id)
  )`);

  // Insert mock products
  const products = [
    { name: 'Wireless Headphones', price: 8299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop&crop=center', description: 'High-quality wireless headphones' },
    { name: 'Smartphone', price: 58199, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&crop=center', description: 'Latest smartphone with advanced features' },
    { name: 'Laptop', price: 107999, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop&crop=center', description: 'Powerful laptop for work and gaming' },
    { name: 'Smart Watch', price: 24899, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop&crop=center', description: 'Fitness tracking smart watch' },
    { name: 'Bluetooth Speaker', price: 6649, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop&crop=center', description: 'Portable bluetooth speaker' },
    { name: 'Gaming Mouse', price: 4149, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop&crop=center', description: 'High-precision gaming mouse' },
    { name: 'Keyboard', price: 10799, image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=200&fit=crop&crop=center', description: 'Mechanical gaming keyboard' },
    { name: 'Monitor', price: 33199, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop&crop=center', description: '27-inch 4K monitor' }
  ];

  const stmt = db.prepare('INSERT OR IGNORE INTO products (name, price, image, description) VALUES (?, ?, ?, ?)');
  products.forEach(product => {
    stmt.run(product.name, product.price, product.image, product.description);
  });
  stmt.finalize();
});

module.exports = db;