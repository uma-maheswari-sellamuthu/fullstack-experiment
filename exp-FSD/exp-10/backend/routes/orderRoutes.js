const express = require('express');
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const User = require('../models/User');

const router = new express.Router();

// Create new order
router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress } = req.body;
    const user = req.user;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No order items' });
    }

    const order = new Order({
      user: user._id,
      items,
      totalAmount,
      shippingAddress
    });

    const createdOrder = await order.save();

    // Clear user's cart
    user.cart = [];
    await user.save();

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
