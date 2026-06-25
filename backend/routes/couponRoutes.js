const express = require("express");

const router = express.Router();

const {
  createCoupon,
  getCoupons,
  validateCoupon,
} = require(
  "../controllers/couponController"
);

router.route("/")
  .post(createCoupon)
  .get(getCoupons);

router.get(
  "/:code",
  validateCoupon
);

module.exports = router;