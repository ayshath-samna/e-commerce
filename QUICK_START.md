# Quick Start Guide

## Running the E-Commerce Application

### Prerequisites
- Node.js installed
- npm installed

### Steps to Run

1. **Install Dependencies** (if not already done)
   ```bash
   npm install
   ```

2. **Start the Backend Server** (Terminal 1)
   ```bash
   npm run server
   ```
   - JSON Server will run on: http://localhost:3000
   - You should see endpoints listed for products, users, cart, and orders

3. **Start the Frontend Server** (Terminal 2)
   ```bash
   npm run dev
   ```
   - React app will run on: http://localhost:5173
   - Open this URL in your browser

### What You Can Do

✅ **Browse Products** - View all products on the Products page
✅ **Search** - Search for products by name or description
✅ **Filter** - Filter by category (Electronics, Clothing, Accessories, Sports, Home)
✅ **Sort** - Sort by price or name
✅ **View Details** - Click any product to see full details
✅ **Add to Cart** - Add products with quantity selection
✅ **Manage Cart** - Update quantities or remove items
✅ **Checkout** - Fill out checkout form (UI only)

### Troubleshooting

**Port Already in Use?**
- If port 3000 is busy, change the server port in package.json:
  ```json
  "server": "json-server --watch db.json --port 3001"
  ```
  Then update the API_BASE_URL in `src/services/api.js`

**Products Not Loading?**
- Make sure JSON Server is running on port 3000
- Check browser console for errors
- Verify db.json exists in the project root

### Testing the Features

1. **Search**: Type "headphones" in the search bar
2. **Filter**: Click "Electronics" category button
3. **Sort**: Select "Price: Low to High" from dropdown
4. **Add to Cart**: Click "Add to Cart" on any product
5. **View Cart**: Click the cart icon in navbar (shows item count)
6. **Checkout**: Click "Proceed to Checkout" from cart page

Enjoy shopping! 🛒
