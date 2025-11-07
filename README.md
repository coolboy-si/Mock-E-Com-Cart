# Mock E-Commerce Cart Application

A full-stack shopping cart application built for Vibe Commerce screening. Features product browsing, cart management, and mock checkout functionality.

## 🚀 Features

### Backend (Node.js/Express + SQLite)
- **GET /api/products** - Fetch 8 mock products with details
- **POST /api/cart** - Add items to cart with quantity
- **DELETE /api/cart/:id** - Remove items from cart
- **PUT /api/cart/:id** - Update item quantities
- **GET /api/cart** - Get cart items with calculated total
- **POST /api/checkout** - Process checkout and generate receipt

### Frontend (React)
- **Products Grid** - Responsive product display with images
- **Shopping Cart** - View, update quantities, remove items
- **Checkout Form** - Customer information collection
- **Receipt Modal** - Order confirmation with details
- **Search Functionality** - Real-time product search with filtering
- **User Authentication** - Login/logout system with profile management
- **Dark Theme Toggle** - Switch between light and dark modes
- **Sliding Promotional Cards** - Interactive banner with product categories
- **Notification System** - User feedback for actions and errors
- **Custom Mobile Layout** - 3-row navbar structure optimized for mobile
- **Indian Localization** - INR currency formatting and Indian context
- **Responsive Design** - Mobile-first approach with custom layouts
- **Real-time Updates** - Cart count and totals update instantly

### Database Features
- SQLite database with persistent storage
- Products and cart tables with relationships
- Automatic cart clearing after checkout
- Mock product data with images and descriptions

## 🛠️ Tech Stack

- **Frontend**: React 18, Axios, CSS3, Custom Mobile Layout
- **Backend**: Node.js, Express.js, SQLite3
- **Database**: SQLite (file-based) with Indian product data
- **API**: RESTful endpoints with JSON responses
- **Localization**: Indian Rupees (INR) currency formatting
- **UI/UX**: Dark theme, search, notifications, sliding banners

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
npm start
```
Server runs on http://localhost:5000

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Application runs on http://localhost:3000

## 🎯 API Endpoints

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/api/products` | Get all products | - |
| POST | `/api/cart` | Add to cart | `{productId, quantity}` |
| GET | `/api/cart` | Get cart items | - |
| PUT | `/api/cart/:id` | Update quantity | `{quantity}` |
| DELETE | `/api/cart/:id` | Remove item | - |
| POST | `/api/checkout` | Process checkout | `{cartItems, customerInfo}` |
| POST | `/api/auth/login` | User authentication | `{username, password}` |
| POST | `/api/auth/logout` | User logout | - |
| GET | `/api/user/profile` | Get user profile | - |

## 📱 Screenshots

### Desktop View
![Homepage](C:\sandeep\Mock_E_com_cart\demo\Screenshot 2025-11-07 153253.png)
*Main products page with search and sliding banner*

![Shopping Cart](C:\sandeep\Mock_E_com_cart\demo\Screenshot 2025-11-07 153216.png)
*Cart management with quantity controls*

### Mobile Responsive
![Mobile View](C:\sandeep\Mock_E_com_cart\demo\Screenshot 2025-11-07 153143.png)
*Mobile-optimized layout with bottom navigation*

### Dark Theme
![Dark Theme](C:\sandeep\Mock_E_com_cart\demo\Screenshot 2025-11-07 153151.png)
*Dark mode interface*

### User Profile
![Profile Page](C:\sandeep\Mock_E_com_cart\demo\Screenshot 2025-11-07 153320.png)
*User profile with statistics and logout*

## 🔧 Key Implementation Details

### Error Handling
- API error responses with appropriate status codes
- Frontend error state management
- User-friendly error messages

### Database Design
```sql
Products: id, name, price, image, description
Cart: id, productId, quantity (with foreign key)
```

### State Management
- React hooks for local state
- API integration with Axios
- Real-time cart updates

### Responsive Design
- CSS Grid for product layout
- Flexbox for cart items
- Mobile-first approach

## 🚀 Running the Application

1. **Start Backend**:
   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Access Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📋 Testing Checklist

### Core Functionality
- ✅ Product display and loading
- ✅ Add items to cart
- ✅ Update item quantities
- ✅ Remove items from cart
- ✅ Cart total calculation (INR)
- ✅ Checkout form validation
- ✅ Receipt generation
- ✅ Database persistence

### UI/UX Features
- ✅ Search functionality
- ✅ Dark theme toggle
- ✅ Sliding promotional cards
- ✅ Notification system
- ✅ User authentication (login/logout)
- ✅ User profile page
- ✅ Indian localization (INR)

### Responsive Design
- ✅ Custom mobile layout (3-row navbar)
- ✅ Mobile-optimized product grid (2 cards/row)
- ✅ Desktop responsive design
- ✅ Cross-device compatibility
- ✅ Error handling

## 🎥 Demo Videos

### Complete App Demo
![App Demo](C:\sandeep\Mock_E_com_cart\demo\mobile app responsive.mp4)
*Complete application functionality showcase*

## 📁 Project Structure

```
Mock_E_com_cart/
├── backend/
│   ├── server.js          # Express server
│   ├── database.js        # SQLite setup
│   ├── package.json       # Dependencies
│   └── ecommerce.db       # SQLite database (auto-generated)
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main app component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Styles
│   └── package.json       # Dependencies
└── README.md              # This file
```

## 📦 Deliverables

### GitHub Repository Structure
- ✅ `/backend` - Express server with SQLite database
- ✅ `/frontend` - React application with responsive design
- ✅ `README.md` - Complete setup instructions and screenshots
- ✅ Project explanation and feature documentation

### Demo Video
- 📹 **1-2 minute demo video** showcasing:
  - Product browsing and cart functionality
  - Add/remove items and quantity updates
  - Checkout process and receipt generation
  - Mobile responsive design
  - Search and authentication features

### Setup Instructions
- ✅ Clear installation steps for both backend and frontend
- ✅ Prerequisites and dependencies listed
- ✅ Port configurations (Backend: 5000, Frontend: 3000)

## 🔮 Future Enhancements

- Payment gateway integration
- Order history and tracking
- Product reviews and ratings
- Inventory management
- Admin dashboard
- Fake Store API integration

## 👨‍💻 Developer

Built by Sandeep for Vibe Commerce technical screening.

## 📄 License

This project is for demonstration purposes only.