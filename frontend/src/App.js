import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import ReceiptModal from './components/ReceiptModal';
import LoginModal from './components/LoginModal';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [currentView, setCurrentView] = useState('products');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [darkTheme, setDarkTheme] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { 
      id: 1, 
      title: "💻 Laptops under ₹99,999", 
      text: "Best deals on gaming & work laptops", 
      color: "#667eea",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=200&fit=crop&crop=center"
    },
    { 
      id: 2, 
      title: "📱 Mobiles starting ₹15,999", 
      text: "Latest smartphones with great offers", 
      color: "#764ba2",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=200&fit=crop&crop=center"
    },
    { 
      id: 3, 
      title: "🎮 Gaming Accessories", 
      text: "Mouse, keyboards & headphones", 
      color: "#f093fb",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=200&fit=crop&crop=center"
    },
    { 
      id: 4, 
      title: "🖥️ Monitors & Electronics", 
      text: "4K displays and smart devices", 
      color: "#f5576c",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=200&fit=crop&crop=center"
    }
  ];

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/products`);
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err) {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term.trim()) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(term.toLowerCase()) ||
        product.description.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API_BASE}/cart`);
      setCart(response.data);
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      await axios.post(`${API_BASE}/cart`, { productId, quantity });
      fetchCart();
      setError('');
    } catch (err) {
      setError('Failed to add item to cart');
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      await axios.delete(`${API_BASE}/cart/${itemId}`);
      fetchCart();
    } catch (err) {
      setError('Failed to remove item from cart');
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      await axios.put(`${API_BASE}/cart/${itemId}`, { quantity });
      fetchCart();
    } catch (err) {
      setError('Failed to update cart item');
    }
  };

  const handleCheckout = async (customerInfo) => {
    try {
      const response = await axios.post(`${API_BASE}/checkout`, {
        cartItems: cart.items,
        customerInfo
      });
      setReceipt(response.data.receipt);
      setShowCheckout(false);
      fetchCart(); // Clear cart
    } catch (err) {
      setError('Checkout failed');
    }
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowLogin(false);
    setError('');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentView('products');
  };

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (notifications > 0) {
      setNotifications(0); // Clear notifications when clicked
    }
  };

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  return (
    <div className={`App ${darkTheme ? 'dark-theme' : ''}`}>
      <header className="header">
        <div className="container">
          {/* Desktop: Single Row / Mobile: Custom Layout */}
          <div className="action-row">
            {/* Desktop Layout */}
            <div className="desktop-layout">
              <h1 className="navbar-title">Vibe Commerce</h1>
              
              {currentView === 'products' && (
                <div className="action-search-box">
                  <input
                    type="text"
                    placeholder="🔍 Search products..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="action-search-input"
                  />
                  {searchTerm && (
                    <button 
                      className="action-clear-search"
                      onClick={() => handleSearch('')}
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}
              
              <button className="action-btn" onClick={toggleTheme}>
                {darkTheme ? '☀️' : '🌙'}
              </button>
              
              <nav className="action-nav">
                <button 
                  className={currentView === 'products' ? 'active' : ''}
                  onClick={() => setCurrentView('products')}
                >
                  🏠 Products
                </button>
                <button 
                  className={currentView === 'cart' ? 'active' : ''}
                  onClick={() => setCurrentView('cart')}
                >
                  🛒 Cart ({cartItemCount})
                </button>
                <button 
                  className={currentView === 'profile' ? 'active' : ''}
                  onClick={() => setCurrentView('profile')}
                >
                  👤 Profile
                </button>
              </nav>
              
              <div className="action-buttons">
                <button className="action-btn" onClick={handleNotificationClick}>
                  🔔
                  {notifications > 0 && <span className="notification-badge">{notifications}</span>}
                </button>
                
                {isLoggedIn ? (
                  <div className="user-menu-compact">
                    <span className="user-name-compact">Hi, {user?.name}!</span>
                    <button className="action-btn logout-btn-compact" onClick={handleLogout}>
                      🚪
                    </button>
                  </div>
                ) : (
                  <button className="action-btn" onClick={() => setShowLogin(true)}>
                    👤
                  </button>
                )}
              </div>
            </div>
            
            {/* Mobile Custom Layout */}
            <div className="mobile-custom-layout">
              {/* Row 1: Title Left, Notification & Theme Right */}
              <div className="mobile-row-1">
                <h1 className="mobile-title">
                  <span className="vibe-text">Vibe</span>
                  <span className="commerce-text">Commerce</span>
                </h1>
                <div className="mobile-top-right">
                  <button className="mobile-notification-btn" onClick={handleNotificationClick}>
                    🔔
                    {notifications > 0 && <span className="notification-badge">{notifications}</span>}
                  </button>
                  <button className="mobile-theme-btn" onClick={toggleTheme}>
                    {darkTheme ? '☀️' : '🌙'}
                  </button>
                </div>
              </div>
              
              {/* Row 2: Delivery Address Left, Cart Right */}
              <div className="mobile-row-2">
                <div className="delivery-address">
                  📍 Deliver to: Home, 123 Main St
                </div>
                <button 
                  className={`mobile-cart-btn ${currentView === 'cart' ? 'active' : ''}`}
                  onClick={() => setCurrentView('cart')}
                >
                  🛒 Cart ({cartItemCount})
                </button>
              </div>
              
              {/* Row 3: Search Left, Products Right */}
              <div className="mobile-row-3">
                {currentView === 'products' && (
                  <div className="mobile-search-box">
                    <input
                      type="text"
                      placeholder="🔍 Search products..."
                      value={searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="mobile-search-input"
                    />
                    {searchTerm && (
                      <button 
                        className="mobile-clear-search"
                        onClick={() => handleSearch('')}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                )}
                <button 
                  className={`mobile-products-btn ${currentView === 'products' ? 'active' : ''}`}
                  onClick={() => setCurrentView('products')}
                >
                  🏠 Products
                </button>
              </div>
            </div>
          </div>
          
          {/* Search Results */}
          {currentView === 'products' && searchTerm && (
            <p className="action-search-results">
              Found {filteredProducts.length} product(s) for "{searchTerm}"
            </p>
          )}
          

        </div>
      </header>

      {/* Sliding Card Below Navbar */}
      {currentView === 'products' && (
        <div className="sliding-card-container">
          <div 
            className="sliding-card" 
            style={{ 
              background: `linear-gradient(135deg, ${slides[currentSlide].color}dd, ${slides[currentSlide].color}aa),
                          url(${slides[currentSlide].image}) center/cover`
            }}
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h3>{slides[currentSlide].title}</h3>
              <p>{slides[currentSlide].text}</p>
              <button className="slide-cta-btn">Shop Now →</button>
            </div>
            <div className="slide-indicators">
              {slides.map((_, index) => (
                <span 
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container">
        {error && <div className="error">{error}</div>}
        
        {loading && <div className="loading">Loading...</div>}
        
        {currentView === 'products' && (
          <ProductGrid 
            products={filteredProducts} 
            onAddToCart={addToCart}
          />
        )}
        
        {currentView === 'cart' && (
          <Cart 
            cart={cart}
            onRemoveItem={removeFromCart}
            onUpdateItem={updateCartItem}
            onCheckout={() => isLoggedIn ? setShowCheckout(true) : setShowLogin(true)}
            isLoggedIn={isLoggedIn}
          />
        )}
        
        {currentView === 'profile' && (
          <div className="profile-container">
            {isLoggedIn ? (
              <div className="profile-content">
                <h2>👤 My Profile</h2>
                <div className="profile-info">
                  <p><strong>Name:</strong> {user?.name}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Phone:</strong> {user?.phone || 'Not provided'}</p>
                </div>
                <div className="profile-stats">
                  <div className="stat-card">
                    <h3>{cartItemCount}</h3>
                    <p>Items in Cart</p>
                  </div>
                  <div className="stat-card">
                    <h3>₹{Math.round(cart.total).toLocaleString('en-IN')}</h3>
                    <p>Cart Total</p>
                  </div>
                </div>
                
                <div className="profile-actions">
                  <button className="profile-logout-btn" onClick={handleLogout}>
                    🚪 Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="login-prompt">
                <h2>Please Login</h2>
                <p>Login to view your profile and manage orders</p>
                <button className="login-btn" onClick={() => setShowLogin(true)}>Login Now</button>
              </div>
            )}
          </div>
        )}
      </div>

      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onCheckout={handleCheckout}
          onClose={() => setShowCheckout(false)}
        />
      )}

      {receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}

      {showLogin && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
        />
      )}

      {showNotifications && (
        <div className="notification-dropdown">
          <div className="notification-content">
            <h3>🔔 Notifications</h3>
            <div className="notification-item">
              <p>🎉 Welcome to Vibe Commerce!</p>
              <span>2 min ago</span>
            </div>
            <div className="notification-item">
              <p>📦 Your cart is waiting for checkout</p>
              <span>1 hour ago</span>
            </div>
            <div className="notification-item">
              <p>🆕 New products added!</p>
              <span>2 hours ago</span>
            </div>
            <button className="close-notifications" onClick={() => setShowNotifications(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-nav">
        <button 
          className={currentView === 'products' ? 'active' : ''}
          onClick={() => setCurrentView('products')}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Home</span>
        </button>
        <button 
          className={currentView === 'cart' ? 'active' : ''}
          onClick={() => setCurrentView('cart')}
        >
          <span className="nav-icon">🛒</span>
          <span className="nav-label">Cart</span>
          {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
        </button>
        <button 
          className={currentView === 'profile' ? 'active' : ''}
          onClick={() => setCurrentView('profile')}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </button>
      </div>
    </div>
  );
}

export default App;