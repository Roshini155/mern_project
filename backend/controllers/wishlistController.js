const WishlistItem = require('../models/WishlistItem');

// Get all wishlist items for a user
exports.getWishlistItems = async (req, res) => {
    try {
        const items = await WishlistItem.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single wishlist item
exports.getWishlistItem = async (req, res) => {
    try {
        const item = await WishlistItem.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create new wishlist item
exports.createWishlistItem = async (req, res) => {
    try {
        const { title, description, price, priority, category, link, imageUrl } = req.body;

        const newItem = new WishlistItem({
            user: req.user.id,
            title,
            description,
            price,
            priority,
            category,
            link,
            imageUrl
        });

        const item = await newItem.save();
        res.status(201).json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update wishlist item
exports.updateWishlistItem = async (req, res) => {
    try {
        const { title, description, price, priority, category, link, imageUrl, isPurchased } = req.body;

        let item = await WishlistItem.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Update fields
        item.title = title || item.title;
        item.description = description || item.description;
        item.price = price !== undefined ? price : item.price;
        item.priority = priority || item.priority;
        item.category = category || item.category;
        item.link = link || item.link;
        item.imageUrl = imageUrl || item.imageUrl;
        item.isPurchased = isPurchased !== undefined ? isPurchased : item.isPurchased;
        item.updatedAt = Date.now();

        item = await item.save();
        res.json(item);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete wishlist item
exports.deleteWishlistItem = async (req, res) => {
    try {
        const item = await WishlistItem.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        res.json({ message: 'Item removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};