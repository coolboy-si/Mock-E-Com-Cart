import React from 'react';

const ProductGrid = ({ products, onAddToCart }) => {
  const handleImageError = (e) => {
    e.target.src = 'https://placehold.co/300x200/cccccc/666666?text=' + encodeURIComponent(e.target.alt);
  };

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
            onError={handleImageError}
          />
          <div className="product-name">{product.name}</div>
          <div className="product-price">₹{Math.round(product.price).toLocaleString('en-IN')}</div>
          <p style={{ color: '#666', marginBottom: '1rem', fontSize: '0.9rem' }}>
            {product.description}
          </p>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product.id)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;