const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");


// GET DASHBOARD STATS

const getDashboardStats = async (
  req,
  res
) => {

  try {

    // COUNTS

    const products =
      await Product.countDocuments();

    const users =
      await User.countDocuments();

    const sellers =
      await User.countDocuments({
        role: "seller",
        isApproved: true,
      });

    const orders =
      await Order.countDocuments();

    // ALL ORDERS

    const allOrders =
      await Order.find({});

    // TOTAL REVENUE

    const revenue =
      allOrders.reduce(
        (acc, order) =>
          acc +
          Number(
            order.totalPrice || 0
          ),
        0
      );

    // PLATFORM COMMISSION (10%)

    const platformCommission =
      revenue * 0.10;

    // SELLER EARNINGS

    const sellerEarnings =
      revenue -
      platformCommission;

    res.json({

      products,

      users,

      sellers,

      orders,

      revenue,

      platformCommission,

      sellerEarnings,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// REVENUE CHART

const getRevenueChart = async (
  req,
  res
) => {

  try {

    const orders =
      await Order.find({});

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const revenueMap = {};

    months.forEach((month) => {
      revenueMap[month] = 0;
    });

    orders.forEach((order) => {

      const date =
        new Date(
          order.createdAt
        );

      const month =
        months[
          date.getMonth()
        ];

      revenueMap[month] +=
        Number(
          order.totalPrice || 0
        );

    });

    const chartData =
      months.map((month) => ({
        month,
        revenue:
          revenueMap[
            month
          ],
      }));

    res.json(chartData);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};


module.exports = {

  getDashboardStats,

  getRevenueChart,

};