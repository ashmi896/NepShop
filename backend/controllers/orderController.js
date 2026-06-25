const asyncHandler = require(
  "express-async-handler"
);

const Order = require("../models/Order");

// CREATE ORDER

const addOrderItems = asyncHandler(
  async (req, res) => {

    const {
      user,
      orderItems,
      shippingAddress,
      totalPrice,
      paymentMethod,
      isPaid,
    } = req.body;

    if (
      !orderItems ||
      orderItems.length === 0
    ) {

      res.status(400);

      throw new Error(
        "No order items"
      );

    }

    const order = new Order({

      user,

      orderItems,

      shippingAddress,

      totalPrice,

      paymentMethod,

      isPaid,

      paidAt: isPaid
        ? new Date()
        : null,

      trackingLocation:
        "Warehouse",

      trackingHistory: [
        {
          location:
            "Warehouse",

          status:
            "Pending",
        },
      ],

    });

    const createdOrder =
      await order.save();

    res.status(201).json(
      createdOrder
    );

  }
);

// GET ALL ORDERS

const getOrders = asyncHandler(
  async (req, res) => {

    const orders =
      await Order.find({})
        .populate(
          "user",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    res.json(orders);

  }
);

// GET SINGLE ORDER

const getOrderById =
  asyncHandler(
    async (req, res) => {

      const order =
        await Order.findById(
          req.params.id
        ).populate(
          "user",
          "name email"
        );

      if (order) {

        res.json(order);

      } else {

        res.status(404);

        throw new Error(
          "Order not found"
        );

      }

    }
  );

// GET USER ORDERS

const getUserOrders =
  asyncHandler(
    async (req, res) => {

      const orders =
        await Order.find({
          user:
            req.params.userId,
        }).sort({
          createdAt: -1,
        });

      res.json(orders);

    }
  );

// UPDATE ORDER STATUS

const updateOrderStatus =
  asyncHandler(
    async (req, res) => {

      const order =
        await Order.findById(
          req.params.id
        );

      if (order) {

        order.status =
          req.body.status;

        const updatedOrder =
          await order.save();

        res.json(
          updatedOrder
        );

      } else {

        res.status(404);

        throw new Error(
          "Order not found"
        );

      }

    }
  );

// UPDATE TRACKING LOCATION

const updateTrackingLocation =
  asyncHandler(
    async (req, res) => {

      const order =
        await Order.findById(
          req.params.id
        );

      if (!order) {

        res.status(404);

        throw new Error(
          "Order not found"
        );

      }

      order.trackingLocation =
        req.body.location;

      if (
        req.body.status
      ) {

        order.status =
          req.body.status;

      }

      order.trackingHistory.push(
        {
          location:
            req.body.location,

          status:
            order.status,
        }
      );

      const updatedOrder =
        await order.save();

      res.json(
        updatedOrder
      );

    }
  );

// MARK ORDER AS PAID

const markOrderPaid =
  asyncHandler(
    async (req, res) => {

      const order =
        await Order.findById(
          req.params.id
        );

      if (order) {

        order.isPaid = true;

        order.paidAt =
          new Date();

        const updatedOrder =
          await order.save();

        res.json(
          updatedOrder
        );

      } else {

        res.status(404);

        throw new Error(
          "Order not found"
        );

      }

    }
  );

// GET SELLER ORDERS

const getSellerOrders =
  asyncHandler(
    async (req, res) => {

      const Product =
        require(
          "../models/Product"
        );

      const sellerProducts =
        await Product.find({
          user:
            req.params.sellerId,
        });

      const productIds =
        sellerProducts.map(
          (p) => p._id
        );

      const orders =
        await Order.find({
          "orderItems.product":
            {
              $in:
                productIds,
            },
        })
          .populate(
            "user",
            "name email"
          )
          .sort({
            createdAt: -1,
          });

      res.json(orders);

    }
  );

module.exports = {
  addOrderItems,
  getOrders,
  getOrderById,
  getUserOrders,
  updateOrderStatus,
  updateTrackingLocation,
  markOrderPaid,
  getSellerOrders,
};