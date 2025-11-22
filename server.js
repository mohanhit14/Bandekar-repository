const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
// CRITICAL CHANGE FOR CLOUD: Use the environment port if available, otherwise 3001
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Allows your React app to talk to this server
app.use(bodyParser.json());

// --- Mock Database (In-Memory) ---

const MENU_ITEMS = [
  { id: 1, category: 'Starters', name: 'Truffle Arancini', price: 12, description: 'Crispy risotto balls with black truffle and mozzarella.', image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80' },
  { id: 2, category: 'Starters', name: 'Burrata Salad', price: 16, description: 'Fresh burrata, heirloom tomatoes, basil pesto, balsamic glaze.', image: 'https://images.unsplash.com/photo-1529312266912-b33cf6227e2f?auto=format&fit=crop&w=800&q=80' },
  { id: 3, category: 'Mains', name: 'Pan-Seared Salmon', price: 28, description: 'Sustainable salmon, lemon butter sauce, asparagus.', image: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?auto=format&fit=crop&w=800&q=80' },
  { id: 4, category: 'Mains', name: 'Wagyu Beef Burger', price: 24, description: 'Brioche bun, aged cheddar, caramelized onions, truffle fries.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
  { id: 5, category: 'Mains', name: 'Wild Mushroom Risotto', price: 22, description: 'Arborio rice, porcini mushrooms, parmesan crisp.', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80' },
  { id: 6, category: 'Desserts', name: 'Dark Chocolate Fondant', price: 14, description: 'Molten center, vanilla bean ice cream.', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80' },
];

const ROOMS = [
  { 
    id: 101, 
    name: 'Deluxe King Room', 
    price: 150, 
    size: '35m²', 
    occupancy: '2 Adults', 
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80',
    amenities: ['King Bed', 'City View', 'Free Wifi', 'Smart TV'] 
  },
  { 
    id: 102, 
    name: 'Executive Suite', 
    price: 280, 
    size: '55m²', 
    occupancy: '3 Adults', 
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    amenities: ['King Bed', 'Living Area', 'Balcony', 'Jacuzzi', 'Mini Bar'] 
  },
  { 
    id: 103, 
    name: 'Garden Villa', 
    price: 450, 
    size: '80m²', 
    occupancy: '4 Adults', 
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    amenities: ['2 Bedrooms', 'Private Pool', 'Kitchenette', 'Patio'] 
  },
];

let orders = []; // Simple in-memory storage for orders

// --- API Endpoints ---

app.get('/', (req, res) => {
    res.send('Bandekar Backend is Live!');
});

// Get Menu
app.get('/api/menu', (req, res) => {
  res.json(MENU_ITEMS);
});

// Get Rooms
app.get('/api/rooms', (req, res) => {
  res.json(ROOMS);
});

// Place Order / Booking
app.post('/api/checkout', (req, res) => {
  const { customerName, email, items, total } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty' });
  }

  const newOrder = {
    id: orders.length + 1,
    date: new Date(),
    customerName,
    email,
    items,
    total
  };

  orders.push(newOrder);
  console.log('New Order Received:', newOrder);

  res.json({ success: true, orderId: newOrder.id, message: 'Booking confirmed successfully!' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Bandekar Server running on port ${PORT}`);
});