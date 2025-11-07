import React from 'react';

const Cart = ({ cart, onRemoveItem, onUpdateItem, onCheckout, isLoggedIn }) => {
  const handleImageError = (e) => {
    e.target.src = 'https://placehold.co/80x80/cccccc/666666?text=' + encodeURIComponent(e.target.alt);
  };
  if (cart.items.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      
      {cart.items.map(item => (
        <div key={item.id} className="cart-item">
          <img 
            src={item.image} 
            alt={item.name}
            className="cart-item-image"
            onError={handleImageError}
          />
          
          <div className="cart-item-details">
            <div className="cart-item-name">{item.name}</div>
            <div className="cart-item-price">₹{Math.round(item.price).toLocaleString('en-IN')} each</div>
            
            <div className="quantity-controls">
              <button 
                className="quantity-btn"
                onClick={() => onUpdateItem(item.id, Math.max(1, item.quantity - 1))}
              >
                -
              </button>
              <span style={{ margin: '0 1rem', fontWeight: 'bold' }}>
                Qty: {item.quantity}
              </span>
              <button 
                className="quantity-btn"
                onClick={() => onUpdateItem(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            
            <div style={{ fontWeight: 'bold', color: '#e74c3c' }}>
              Subtotal: ₹{Math.round(item.subtotal).toLocaleString('en-IN')}
            </div>
          </div>
          
          <button 
            className="remove-btn"
            onClick={() => onRemoveItem(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      
      <div className="cart-total">
        Total: ₹{Math.round(cart.total).toLocaleString('en-IN')}
      </div>
      
      <button 
        className="checkout-btn"
        onClick={onCheckout}
        disabled={cart.items.length === 0}
      >
        {isLoggedIn ? 'Proceed to Checkout' : 'Login to Checkout'}
      </button>
    </div>
  );
};

export default Cart;