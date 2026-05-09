const express = require('express');
const auth = require('../middleware/auth');
const router = new express.Router();

// Get user cart
router.get('/', auth, async (req, res) => {
  try {
    const user = await req.user.populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add to cart
router.post('/add', auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = req.user;

    const cartItemIndex = user.cart.findIndex(item => item.product.toString() === productId);

    if (cartItemIndex > -1) {
      // Update quantity if item exists
      user.cart[cartItemIndex].quantity += (quantity || 1);
    } else {
      // Add new item
      user.cart.push({ product: productId, quantity: quantity || 1 });
    }

    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove from cart
router.post('/remove', auth, async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;

    user.cart = user.cart.filter(item => item.product.toString() !== productId);

    await user.save();
    await user.populate('cart.product');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
