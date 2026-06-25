const express = require("express");

const router = express.Router();

const {
  getProducts,
  createProduct,
  getProductById,
  deleteProduct,
  updateProduct,
  getSellerProducts,
  searchProducts,
  createProductReview,
} = require("../controllers/productController");


// GET ALL PRODUCTS + CREATE PRODUCT

router.route("/")
  .get(getProducts)
  .post(createProduct);


// SEMANTIC SEARCH

router.get(
  "/search",
  searchProducts
);


// GET SELLER PRODUCTS

router.get(
  "/seller/:sellerId",
  getSellerProducts
);


// GET SINGLE PRODUCT
router.post(
  "/:id/reviews",
  createProductReview
);
router.route("/:id")
  .get(getProductById)
  .delete(deleteProduct)
  .put(updateProduct);

module.exports = router;