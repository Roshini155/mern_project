const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (no database needed)
let wishlistItems = [];
let currentId = 1;

// Get all wishlist items
app.get('/api/wishlist', (req, res) => {
    res.json(wishlistItems);
});

// Get single wishlist item
app.get('/api/wishlist/:id', (req, res) => {
    const item = wishlistItems.find(item => item.id == req.params.id);
    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
});

// Add new wishlist item
app.post('/api/wishlist', (req, res) => {
    const newItem = {
        id: currentId++,
        ...req.body,
        createdAt: new Date(),
        isPurchased: false
    };
    
    wishlistItems.push(newItem);
    res.status(201).json(newItem);
});

// Update wishlist item
app.put('/api/wishlist/:id', (req, res) => {
    const index = wishlistItems.findIndex(item => item.id == req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }
    
    wishlistItems[index] = {
        ...wishlistItems[index],
        ...req.body,
        updatedAt: new Date()
    };
    
    res.json(wishlistItems[index]);
});

// Delete wishlist item
app.delete('/api/wishlist/:id', (req, res) => {
    const index = wishlistItems.findIndex(item => item.id == req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }
    
    const deletedItem = wishlistItems.splice(index, 1)[0];
    res.json({ message: 'Item deleted', item: deletedItem });
});

// Get statistics
app.get('/api/stats', (req, res) => {
    const total = wishlistItems.length;
    const purchased = wishlistItems.filter(item => item.isPurchased).length;
    const totalValue = wishlistItems.reduce((sum, item) => sum + (item.price || 0), 0);
    
    res.json({
        total,
        purchased,
        remaining: total - purchased,
        totalValue: totalValue.toFixed(2)
    });
});

// Add some sample data
app.get('/api/seed', (req, res) => {
    const sampleItems = [
        {
            id: currentId++,
            title: "Wireless Headphones",
            description: "Noise cancelling Bluetooth headphones",
            price: 199.99,
            priority: "high",
            category: "Electronics",
            link: "https://example.com/headphones",
            imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            isPurchased: false,
            createdAt: new Date()
        },
        {
            id: currentId++,
            title: "Programming Book",
            description: "Learn React in 30 days",
            price: 29.99,
            priority: "medium",
            category: "Books",
            link: "https://example.com/book",
            imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
            isPurchased: true,
            createdAt: new Date(Date.now() - 86400000)
        },
        {
            id: currentId++,
            title: "Coffee Mug",
            description: "Ceramic mug with custom design",
            price: 15.50,
            priority: "low",
            category: "Home",
            link: "https://example.com/mug",
            imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400",
            isPurchased: false,
            createdAt: new Date(Date.now() - 172800000)
        }
    ];
    
    wishlistItems.push(...sampleItems);
    res.json({ message: 'Sample data added', items: sampleItems });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Wishlist API is running!',
        endpoints: {
            'GET /api/wishlist': 'Get all items',
            'POST /api/wishlist': 'Add new item',
            'GET /api/wishlist/:id': 'Get single item',
            'PUT /api/wishlist/:id': 'Update item',
            'DELETE /api/wishlist/:id': 'Delete item',
            'GET /api/stats': 'Get statistics',
            'GET /api/seed': 'Add sample data'
        }
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`🔗 Open http://localhost:${PORT} to test API`);
});