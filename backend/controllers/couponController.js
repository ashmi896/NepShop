const Coupon = require("../models/Coupon");

// CREATE COUPON

const createCoupon = async (
  req,
  res
) => {

  try {

    const {
      code,
      discountPercentage,
      expiryDate,
    } = req.body;

    const coupon =
      new Coupon({
        code,
        discountPercentage,
        expiryDate,
      });

    const createdCoupon =
      await coupon.save();

    res.status(201).json(
      createdCoupon
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// GET ALL COUPONS

const getCoupons = async (
  req,
  res
) => {

  try {

    const coupons =
      await Coupon.find({})
        .sort({
          createdAt: -1,
        });

    res.json(coupons);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// VALIDATE COUPON

const validateCoupon = async (
  req,
  res
) => {

  try {

    const coupon =
      await Coupon.findOne({
        code:
          req.params.code.toUpperCase(),
      });

    if (!coupon) {

      return res
        .status(404)
        .json({
          message:
            "Coupon not found",
        });

    }

    if (!coupon.isActive) {

      return res
        .status(400)
        .json({
          message:
            "Coupon inactive",
        });

    }

    if (
      new Date() >
      new Date(
        coupon.expiryDate
      )
    ) {

      return res
        .status(400)
        .json({
          message:
            "Coupon expired",
        });

    }

    res.json(coupon);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};

module.exports = {
  createCoupon,
  getCoupons,
  validateCoupon,
};