import React, { useState } from 'react';

const CheckoutModal = ({ cart, onCheckout, onClose }) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: '',
    phone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.email) {
      alert('Please fill in required fields (Name and Email)');
      return;
    }
    onCheckout(customerInfo);
  };

  const handleChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Checkout</h2>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <h3>Order Summary</h3>
          {cart.items.map(item => (
            <div key={item.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              padding: '0.5rem 0',
              borderBottom: '1px solid #eee'
            }}>
              <span>{item.name} x {item.quantity}</span>
              <span>₹{Math.round(item.subtotal).toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            fontWeight: 'bold',
            fontSize: '1.2rem',
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '2px solid #eee'
          }}>
            <span>Total:</span>
            <span>₹{Math.round(cart.total).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={customerInfo.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={customerInfo.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={customerInfo.address}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={customerInfo.phone}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-buttons">
            <button type="submit" className="btn-primary">
              Complete Order
            </button>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;