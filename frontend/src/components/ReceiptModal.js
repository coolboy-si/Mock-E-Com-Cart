import React from 'react';

const ReceiptModal = ({ receipt, onClose }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <div className="receipt">
          <h2>✅ Order Confirmed!</h2>
          
          <div className="receipt-details">
            <p><strong>Order ID:</strong> {receipt.orderId}</p>
            <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
            
            {receipt.customerInfo.name && (
              <p><strong>Customer:</strong> {receipt.customerInfo.name}</p>
            )}
            
            {receipt.customerInfo.email && (
              <p><strong>Email:</strong> {receipt.customerInfo.email}</p>
            )}
            
            <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Items Ordered:</h3>
            
            {receipt.items.map((item, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '0.5rem 0',
                borderBottom: '1px solid #eee'
              }}>
                <span>{item.name} x {item.quantity}</span>
                <span>₹{Math.round(item.quantity * item.price).toLocaleString('en-IN')}</span>
              </div>
            ))}
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontWeight: 'bold',
              fontSize: '1.3rem',
              marginTop: '1rem',
              paddingTop: '1rem',
              borderTop: '2px solid #27ae60',
              color: '#27ae60'
            }}>
              <span>Total Paid:</span>
              <span>₹{Math.round(receipt.total).toLocaleString('en-IN')}</span>
            </div>
          </div>
          
          <p style={{ 
            marginTop: '1.5rem', 
            color: '#666',
            fontStyle: 'italic'
          }}>
            Thank you for your purchase! A confirmation email will be sent shortly.
          </p>
          
          <button 
            className="btn-primary" 
            onClick={onClose}
            style={{ marginTop: '1.5rem', width: '100%' }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;