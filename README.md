# E-Commerce Web Application

A full-featured e-commerce web application built with **React.js** and **JSON Server**.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)
![JSON Server](https://img.shields.io/badge/JSON%20Server-1.0.0-green)

## 🚀 Features

### Frontend (React)
- ✅ **React Functional Components** with Hooks
- ✅ **React Router** for navigation
- ✅ **Context API** for global state management
- ✅ **Axios** for API communication
- ✅ **Responsive Design** with modern CSS
- ✅ **Loading States** and error handling
- ✅ **LocalStorage** for cart persistence

### Pages
1. **Home Page** - Featured products and hero section
2. **Products Page** - Complete product listing with:
   - Search functionality
   - Category filtering
   - Price sorting (low to high, high to low)
   - Name sorting (A-Z, Z-A)
3. **Product Detail Page** - Individual product information
4. **Cart Page** - Shopping cart with add/remove/update quantity
5. **Checkout Page** - Order form (UI only)

### Backend (JSON Server)
- ✅ RESTful API endpoints
- ✅ Products database
- ✅ Users database
- ✅ Cart management
- ✅ Orders tracking
- ✅ Pagination support
- ✅ Query parameter filtering

## 📁 Project Structure

```
ecommerce-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── ProductCard.jsx
│   │   └── ProductCard.css
│   ├── context/
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Products.jsx
│   │   ├── Products.css
│   │   ├── ProductDetail.jsx
│   │   ├── ProductDetail.css
│   │   ├── Cart.jsx
│   │   ├── Cart.css
│   │   ├── Checkout.jsx
│   │   └── Checkout.css
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run the Application

You need to run **both** the frontend and backend servers:

#### Terminal 1 - Start JSON Server (Backend)
```bash
npm run server
```
This will start the JSON Server on `http://localhost:3000`

#### Terminal 2 - Start React App (Frontend)
```bash
npm run dev
```
This will start the Vite dev server on `http://localhost:5173`

### Alternative: One-Command Setup
Open two terminals and run:
```bash
# Terminal 1
npm run server

# Terminal 2
npm run dev
```

## 📡 API Endpoints

### Products
- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `GET /products?q=search` - Search products
- `GET /products?category=Electronics` - Filter by category
- `GET /products?_page=1&_limit=9` - Pagination

### Cart
- `GET /cart` - Get cart items
- `POST /cart` - Add item to cart
- `PATCH /cart/:id` - Update cart item
- `DELETE /cart/:id` - Remove cart item

### Orders
- `GET /orders` - Get all orders
- `POST /orders` - Create new order
- `GET /orders/:id` - Get order by ID

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID

## 🎨 Design Features

- **Modern Dark Theme** with vibrant gradients
- **Glassmorphism** effects
- **Smooth Animations** and transitions
- **Hover Effects** on interactive elements
- **Responsive Design** for all screen sizes
- **Custom Scrollbar** styling
- **Premium Typography** using Inter font

## 🔧 Technologies Used

### Frontend
- React 19.2.0
- React Router DOM 7.10.1
- Axios 1.13.2
- Vite 7.2.4

### Backend
- JSON Server 1.0.0-beta.3

### Styling
- Vanilla CSS with CSS Variables
- Google Fonts (Inter)
- Custom Design System

## 💡 Key Features Explained

### 1. Search Functionality
Search products by name or description in real-time.

### 2. Category Filtering
Filter products by categories: Electronics, Clothing, Accessories, Sports, Home.

### 3. Sorting Options
- Default order
- Price: Low to High
- Price: High to Low
- Name: A to Z
- Name: Z to A

### 4. Cart Management
- Add products to cart
- Update quantities
- Remove items
- Persistent storage using localStorage
- Real-time cart count badge

### 5. Checkout Process
- Personal information form
- Shipping address
- Payment details (UI only)
- Order summary
- Success confirmation

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🚦 Available Scripts

- `npm run dev` - Start frontend development server
- `npm run server` - Start JSON Server backend
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Database Schema

### Products
```json
{
  "id": 1,
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "image": "image-url",
  "stock": 50
}
```

### Users
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Cart
```json
{
  "id": 1,
  "userId": 1,
  "productId": 2,
  "quantity": 1
}
```

### Orders
```json
{
  "id": 1,
  "orderId": "ORD-2024-001",
  "userId": 1,
  "products": [...],
  "totalAmount": 199.99,
  "date": "2024-12-15T10:30:00Z",
  "status": "delivered"
}
```

## 🎯 Future Enhancements

- [ ] User authentication (login/register)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order history page
- [ ] Payment gateway integration
- [ ] Admin dashboard
- [ ] Product image gallery
- [ ] Stock management
- [ ] Discount codes/coupons

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ using React and JSON Server

---

**Happy Shopping! 🛒**
