const mongoose = require("mongoose");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const Product = require("./models/Product");

const products = require("./data/products");

dotenv.config();

connectDB();

const importData = async () => {
  try {

    await Product.deleteMany();

    const sampleProducts = products.map((product) => {
  return {
    ...product,
    user: "6a0553a22fb49418aa18188a",
  };
});

await Product.insertMany(sampleProducts);
    console.log("Data Imported!");

    process.exit();

  } catch (error) {

    console.error(`${error}`);

    process.exit(1);

  }
};

importData();