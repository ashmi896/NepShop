const Product = require("../models/Product");


// GET ALL PRODUCTS

const getProducts = async (req, res) => {

  try {

    const products =
      await Product.find({});

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET SINGLE PRODUCT

const getProductById = async (
  req,
  res
) => {

  try {

    const product =
      await Product.findById(
        req.params.id
      );

    if (product) {

      res.json(product);

    } else {

      res.status(404).json({
        message:
          "Product not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// CREATE PRODUCT

const createProduct = async (
  req,
  res
) => {

  try {

    const {
      name,
      image,
      category,
      description,
      price,
      countInStock,
      user,
      keywords,
    } = req.body;

    const product =
      new Product({

        name,

        image,

        category,

        description,

        price,

        countInStock,

        user,

        keywords,

      });

    const createdProduct =
      await product.save();

    res.status(201).json(
      createdProduct
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET SELLER PRODUCTS

const getSellerProducts =
  async (req, res) => {

    try {

      const products =
        await Product.find({
          user:
            req.params.sellerId,
        });

      res.json(products);

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  };


// DELETE PRODUCT

const deleteProduct = async (
  req,
  res
) => {

  try {

    const product =
      await Product.findById(
        req.params.id
      );

    if (product) {

      await product.deleteOne();

      res.json({
        message:
          "Product removed",
      });

    } else {

      res.status(404).json({
        message:
          "Product not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// UPDATE PRODUCT

const updateProduct = async (
  req,
  res
) => {

  try {

    const product =
      await Product.findById(
        req.params.id
      );

    if (product) {

      product.name =
        req.body.name ||
        product.name;

      product.category =
        req.body.category ||
        product.category;

      product.image =
        req.body.image ||
        product.image;

      product.description =
        req.body.description ||
        product.description;

      product.keywords =
        req.body.keywords ||
        product.keywords;

      product.price =
        req.body.price ||
        product.price;

      product.countInStock =
        req.body.countInStock ||
        product.countInStock;

      const updatedProduct =
        await product.save();

      res.json(
        updatedProduct
      );

    } else {

      res.status(404).json({
        message:
          "Product not found",
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// SEMANTIC SEARCH

const searchProducts = async (
  req,
  res
) => {

  try {

    const query =
      req.query.q?.toLowerCase() || "";

    const products =
      await Product.find({});

    const results =
      products.filter((product) => {

        const searchableText = `
          ${product.name}
          ${product.category}
          ${product.description}
          ${(product.keywords || []).join(" ")}
        `.toLowerCase();

        return searchableText.includes(
          query
        );

      });

    res.json(results);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// CREATE PRODUCT REVIEW

const createProductReview = async (
  req,
  res
) => {

  try {

    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {

      return res
        .status(404)
        .json({
          message:
            "Product not found",
        });

    }

    const {
      name,
      rating,
      comment,
    } = req.body;

    const review = {

      name,

      rating: Number(
        rating
      ),

      comment,

    };

    product.reviews.push(
      review
    );

    product.numReviews =
      product.reviews.length;

    product.rating =
      product.reviews.reduce(
        (
          acc,
          item
        ) =>
          item.rating + acc,
        0
      ) /
      product.reviews.length;

    await product.save();

    res.status(201).json({
      message:
        "Review added",
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};


module.exports = {
  getProducts,
  getProductById,
  createProduct,
  getSellerProducts,
  deleteProduct,
  updateProduct,
  searchProducts,
  createProductReview,
};