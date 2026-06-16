// Order routes — Demo (includes curbside arrival check-in)
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

// GET   /api/orders            → list all orders
// POST  /api/orders            → place a new order
// PATCH /api/orders/:id/status → update order status (preparing/ready/handed_off)
// PATCH /api/orders/:id/arrive → customer checks in with car details
router.get("/", orderController.getOrders);
router.post("/", orderController.createOrder);
router.patch("/:id/status", orderController.updateStatus);
router.patch("/:id/arrive", orderController.arrive);

module.exports = router;
