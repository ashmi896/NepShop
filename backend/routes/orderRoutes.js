const express = require("express");

const router = express.Router();

const {
  addOrderItems,
  getOrders,
  getOrderById,
  getUserOrders,
  updateOrderStatus,
  updateTrackingLocation,
  markOrderPaid,
  getSellerOrders,
} = require(
  "../controllers/orderController"
);

// CREATE ORDER

router.post(
  "/",
  addOrderItems
);

// GET ALL ORDERS

router.get(
  "/",
  getOrders
);

// GET USER ORDERS

router.get(
  "/user/:userId",
  getUserOrders
);

// GET SELLER ORDERS

router.get(
  "/seller/:sellerId",
  getSellerOrders
);

// GET SINGLE ORDER

router.get(
  "/:id",
  getOrderById
);

// UPDATE STATUS

router.put(
  "/:id/status",
  updateOrderStatus
);

// UPDATE TRACKING LOCATION

router.put(
  "/:id/tracking",
  updateTrackingLocation
);

// MARK AS PAID

router.put(
  "/:id/pay",
  markOrderPaid
);

module.exports = router;