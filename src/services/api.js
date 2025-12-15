import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Products API
export const productsAPI = {
    // Get all products with optional filters
    getAll: (params = {}) => api.get('/products', { params }),

    // Get single product by ID
    getById: (id) => api.get(`/products/${id}`),

    // Search products by name
    search: (query) => api.get('/products', { params: { q: query } }),

    // Filter by category
    filterByCategory: (category) => api.get('/products', { params: { category } }),

    // Get with pagination
    getPaginated: (page = 1, limit = 9) =>
        api.get('/products', { params: { _page: page, _limit: limit } }),
};

// Cart API
export const cartAPI = {
    // Get cart items for a user
    getCartItems: (userId) => api.get('/cart', { params: { userId } }),

    // Add item to cart
    addItem: (cartItem) => api.post('/cart', cartItem),

    // Update cart item
    updateItem: (id, updates) => api.patch(`/cart/${id}`, updates),

    // Remove item from cart
    removeItem: (id) => api.delete(`/cart/${id}`),
};

// Orders API
export const ordersAPI = {
    // Get all orders for a user
    getUserOrders: (userId) => api.get('/orders', { params: { userId } }),

    // Create new order
    createOrder: (order) => api.post('/orders', order),

    // Get order by ID
    getById: (id) => api.get(`/orders/${id}`),
};

// Users API
export const usersAPI = {
    // Get user by ID
    getById: (id) => api.get(`/users/${id}`),

    // Get user by email
    getByEmail: (email) => api.get('/users', { params: { email } }),

    // Create new user
    create: (user) => api.post('/users', user),
};

export default api;
