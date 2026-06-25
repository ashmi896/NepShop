const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();


// GET ALL USERS

router.get("/", async (req, res) => {

  try {

    const users = await User.find({}).select(
      "-password"
    );

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// MAKE ADMIN

router.put(
  "/:id/admin",
  async (req, res) => {

    try {

      const user = await User.findById(
        req.params.id
      );

      if (!user) {

        return res.status(404).json({
          message: "User not found",
        });

      }
user.role = "seller";

user.isApproved = true;

      await user.save();

      res.json({
        message:
  "Seller approved successfully",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


// DELETE USER

router.delete(
  "/:id",
  async (req, res) => {

    try {

      const user = await User.findById(
        req.params.id
      );

      if (!user) {

        return res.status(404).json({
          message: "User not found",
        });

      }

      await user.deleteOne();

      res.json({
        message:
          "User deleted successfully",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


// REGISTER USER

router.post(
  "/register",
  async (req, res) => {

    try {

      const {
  name,
  email,
  password,

  role,

  shopName,

  shopCategory,
} = req.body;

      const userExists =
        await User.findOne({
          email,
        });

      if (userExists) {

        return res.status(400).json({
          message:
            "User already exists",
        });

      }

      const salt =
        await bcrypt.genSalt(10);

      const hashedPassword =
        await bcrypt.hash(
          password,
          salt
        );

      const user =
await User.create({
  name,
  email,

  password: hashedPassword,

  role:
    role || "customer",

  shopName:
    shopName || "",

  shopCategory:
    shopCategory || "",

  isApproved:
    role === "seller"
      ? false
      : true,
});
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
       role:
  user.role,

shopName:
  user.shopName,

shopCategory:
  user.shopCategory,

isApproved:
  user.isApproved,

        token: jwt.sign(
          { id: user._id },
          process.env.JWT_SECRET,
          {
            expiresIn: "30d",
          }
        ),
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


// LOGIN USER

router.post(
  "/login",
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      const user =
        await User.findOne({
          email,
        });

      if (
        user &&
        (await bcrypt.compare(
          password,
          user.password
        ))
      ) {

        res.json({
  _id: user._id,
  name: user.name,
  email: user.email,

  role: user.role,

  shopName: user.shopName,

  shopCategory: user.shopCategory,

  isApproved: user.isApproved,

  token: jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    {
      expiresIn: "30d",
    }
  ),
});

      } else {

        res.status(401).json({
          message:
            "Invalid email or password",
        });

      }

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);
router.put(
  "/:id/seller-request",
  async (req, res) => {

    try {

      const user = await User.findById(
        req.params.id
      );

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const {
        shopName,
        shopCategory,
      } = req.body;

      user.role = "seller";

      user.shopName = shopName;

      user.shopCategory =
        shopCategory;

      user.isApproved = false;

      await user.save();

      res.json({
        message:
          "Seller request submitted",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);
router.put(
  "/:id/seller-request",
  async (req, res) => {
    try {
      const user = await User.findById(
        req.params.id
      );

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const {
        shopName,
        shopCategory,
      } = req.body;

      user.role = "seller";

      user.shopName = shopName;

      user.shopCategory =
        shopCategory;

      user.isApproved = false;

      await user.save();

      res.json({
        message:
          "Seller request submitted",
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
  }
);
router.put(
  "/:id/approve-seller",
  async (req, res) => {

    try {

      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {

        return res.status(404).json({
          message:
            "User not found",
        });

      }

      user.isApproved = true;

      await user.save();

      res.json({
        message:
          "Seller approved successfully",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  }
);
router.put(
  "/:id/approve-seller",
  async (req, res) => {

    try {

      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res.status(404).json({
          message:
            "User not found",
        });
      }

      user.isApproved = true;

      await user.save();

      res.json({
        message:
          "Seller Approved Successfully",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  }
);
module.exports = router;