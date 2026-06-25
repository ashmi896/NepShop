import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ProductPage() {

  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [rating, setRating] =
    useState(5);

  const [comment, setComment] =
    useState("");

  useEffect(() => {

    const fetchProduct = async () => {

      const { data } =
        await axios.get(
          `http://localhost:5000/api/products/${id}`
        );

      setProduct(data);

    };

    fetchProduct();

  }, [id]);

  const submitReviewHandler =
    async () => {

      try {

        const userInfo =
          JSON.parse(
            localStorage.getItem(
              "userInfo"
            )
          );

        if (!userInfo) {

          alert(
            "Please login first"
          );

          return;

        }

        await axios.post(
          `http://localhost:5000/api/products/${id}/reviews`,
          {
            name: userInfo.name,
            rating,
            comment,
          }
        );

        alert(
          "Review Added ⭐"
        );

        window.location.reload();

      } catch (error) {

  console.log(error);

  alert(
    error.response?.data?.message ||
    error.message
  );

}

    };

  if (!product) {

    return (

      <div className="min-h-screen flex items-center justify-center text-3xl font-bold">

        Loading...

      </div>

    );

  }

  const addToCartHandler = () => {

    const existingCart =
      JSON.parse(
        localStorage.getItem(
          "cart"
        )
      ) || [];

    const cartItem = {
      _id: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
    };

    existingCart.push(
      cartItem
    );

    localStorage.setItem(
      "cart",
      JSON.stringify(
        existingCart
      )
    );

    window.location.href =
      "/cart";

  };

  const addToWishlistHandler =
    () => {

      const existingWishlist =
        JSON.parse(
          localStorage.getItem(
            "wishlist"
          )
        ) || [];

      const alreadyExists =
        existingWishlist.find(
          (item) =>
            item._id ===
            product._id
        );

      if (alreadyExists) {

        alert(
          "Already in Wishlist ❤️"
        );

        return;

      }

      existingWishlist.push({
        _id: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
      });

      localStorage.setItem(
        "wishlist",
        JSON.stringify(
          existingWishlist
        )
      );

      alert(
        "Added to Wishlist ❤️"
      );

    };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <Link
        to="/"
        className="bg-black text-white px-5 py-2 rounded-lg inline-block mb-8"
      >
        ← Go Back
      </Link>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-10 grid md:grid-cols-2 gap-10">

        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl h-[500px] object-cover"
        />

        <div>

          <h1 className="text-5xl font-bold mb-6">
            {product.name}
          </h1>

          <div className="text-yellow-500 text-2xl mb-4">

            ⭐{" "}
            {product.rating?.toFixed(
              1
            )}

            <span className="text-gray-600 ml-2">

              (
              {
                product.numReviews
              }{" "}
              Reviews)

            </span>

          </div>

          <p className="text-3xl font-bold text-orange-500 mb-6">
            Rs.{" "}
            {Number(
              product.price
            ).toLocaleString()}
          </p>

          <p className="text-gray-700 text-lg mb-8">
            {
              product.description
            }
          </p>

          <div className="flex gap-4">

            <button
              onClick={
                addToCartHandler
              }
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-xl font-semibold transition"
            >
              Add To Cart
            </button>

            <button
              onClick={
                addToWishlistHandler
              }
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-xl text-xl font-semibold transition"
            >
              ❤️ Wishlist
            </button>

          </div>

          <p className="mt-6 text-green-600 font-semibold text-lg">

            {product.countInStock >
            0
              ? "In Stock"
              : "Out of Stock"}

          </p>

          <p className="mt-4 text-gray-500">

            Product ID:{" "}
            {product._id}

          </p>

        </div>

      </div>

      {/* Reviews */}

      <div className="max-w-6xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow">

        <h2 className="text-3xl font-bold mb-6">
          Customer Reviews ⭐
        </h2>

        {product.reviews
          ?.length === 0 ? (

          <p>
            No reviews yet.
          </p>

        ) : (

          product.reviews?.map(
            (
              review,
              index
            ) => (

              <div
                key={index}
                className="border-b py-4"
              >

                <h3 className="font-bold">
                  {
                    review.name
                  }
                </h3>

                <p>
                  ⭐{" "}
                  {
                    review.rating
                  }
                </p>

                <p>
                  {
                    review.comment
                  }
                </p>

              </div>

            )
          )

        )}

        <div className="mt-8">

          <h3 className="text-2xl font-bold mb-4">
            Write a Review
          </h3>

          <select
            value={rating}
            onChange={(e) =>
              setRating(
                e.target.value
              )
            }
            className="border p-3 rounded mb-4 w-full"
          >

            <option value="5">
              5 Stars
            </option>

            <option value="4">
              4 Stars
            </option>

            <option value="3">
              3 Stars
            </option>

            <option value="2">
              2 Stars
            </option>

            <option value="1">
              1 Star
            </option>

          </select>

          <textarea
            value={comment}
            onChange={(e) =>
              setComment(
                e.target.value
              )
            }
            placeholder="Write your review..."
            className="border p-4 rounded w-full h-32 mb-4"
          />

          <button
            onClick={
              submitReviewHandler
            }
            className="bg-orange-500 text-white px-6 py-3 rounded-lg"
          >
            Submit Review
          </button>

        </div>

      </div>

    </div>

  );

}

export default ProductPage;