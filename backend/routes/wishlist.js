const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// @route   GET /api/wishlist
// @desc    Get all wishlist items
router.get('/', wishlistController.getWishlistItems);

// @route   GET /api/wishlist/:id
// @desc    Get single wishlist item
router.get('/:id', wishlistController.getWishlistItem);

// @route   POST /api/wishlist
// @desc    Create new wishlist item
router.post('/', wishlistController.createWishlistItem);

// @route   PUT /api/wishlist/:id
// @desc    Update wishlist item
router.put('/:id', wishlistController.updateWishlistItem);

// @route   DELETE /api/wishlist/:id
// @desc    Delete wishlist item
router.delete('/:id', wishlistController.deleteWishlistItem);

module.exports = router;