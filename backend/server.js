const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET /api/products - Get all products
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// POST /api/cart - Add item to cart
app.post('/api/cart', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  
  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  // Check if item already exists in cart
  db.get('SELECT * FROM cart WHERE productId = ?', [productId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (row) {
      // Update quantity if item exists
      const newQuantity = row.quantity + quantity;
      db.run('UPDATE cart SET quantity = ? WHERE productId = ?', [newQuantity, productId], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Cart updated successfully', productId, quantity: newQuantity });
      });
    } else {
      // Insert new item
      db.run('INSERT INTO cart (productId, quantity) VALUES (?, ?)', [productId, quantity], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Item added to cart successfully', productId, quantity });
      });
    }
  });
});

// DELETE /api/cart/:id - Remove item from cart
app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM cart WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    res.json({ message: 'Item removed from cart successfully' });
  });
});

// GET /api/cart - Get cart items with total
app.get('/api/cart', (req, res) => {
  const query = `
    SELECT c.id, c.productId, c.quantity, p.name, p.price, p.image,
           (c.quantity * p.price) as subtotal
    FROM cart c
    JOIN products p ON c.productId = p.id
  `;
  
  db.all(query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    const total = rows.reduce((sum, item) => sum + item.subtotal, 0);
    
    res.json({
      items: rows,
      total: parseFloat(total.toFixed(2))
    });
  });
});

// POST /api/checkout - Process checkout
app.post('/api/checkout', (req, res) => {
  const { cartItems, customerInfo } = req.body;
  
  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const total = cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const orderId = uuidv4();
  
  // Clear cart after checkout
  db.run('DELETE FROM cart', (err) => {
    if (err) {
      console.error('Error clearing cart:', err);
    }
  });

  const receipt = {
    orderId,
    items: cartItems,
    total: parseFloat(total.toFixed(2)),
    timestamp: new Date().toISOString(),
    customerInfo: customerInfo || {}
  };

  res.json({
    message: 'Checkout successful',
    receipt
  });
});

// PUT /api/cart/:id - Update cart item quantity
app.put('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  
  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: 'Valid quantity is required' });
  }

  db.run('UPDATE cart SET quantity = ? WHERE id = ?', [quantity, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    res.json({ message: 'Cart item updated successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});