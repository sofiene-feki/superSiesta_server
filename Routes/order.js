const express = require("express");
const router = express.Router();

// Middleware (optional for auth)
// const { authCheck, adminCheck } = require('../middlewares/auth');

// Controller functions
const {
  createOrder,
  getOrder,
  updateOrder,
  deleteOrder,
  listOrders,
} = require("../Controlles/order");

// Create a new order
router.post("/order", createOrder);

// Get all orders
router.get("/orders", listOrders);

// Get a single order by ID
router.get("/order/:id", getOrder);

// Update order by ID
router.put("/order/:id", updateOrder);

// Delete order by ID
router.delete("/order/:id", deleteOrder);

module.exports = router;
