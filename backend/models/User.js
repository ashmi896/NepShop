const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
  type: String,
  enum: [
    "customer",
    "seller",
    "superadmin",
  ],
  default: "customer",
},

shopName: {
  type: String,
  default: "",
},

shopCategory: {
  type: String,
  default: "",
},

isApproved: {
  type: Boolean,
  default: false,
},
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;