import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function HomePage() {

  const [products, setProducts] = useState([]);
const [search, setSearch] = useState("");
const [selectedCategory, setSelectedCategory] =
  useState("All");
  const userInfo =
    JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {

  const fetchProducts = async () => {

    try {

      let url =
        "http://localhost:5000/api/products";

      if (search.trim()) {

        url =
          `http://localhost:5000/api/products/search?q=${search}`;

      }

      const { data } =
        await axios.get(url);

      setProducts(data);

    } catch (error) {

      console.log(error);

    }

  };

  fetchProducts();

}, [search]);
const renderStars = (rating) => {

  const rounded =
    Math.round(rating || 0);

  return "⭐".repeat(rounded);

};
const topRatedProducts = [...products]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 4);

const newArrivals = [...products]
  .sort(
    (a, b) =>
      new Date(b.createdAt) -
      new Date(a.createdAt)
  )
  .slice(0, 4);
  return (

    <div className="bg-gray-100 min-h-screen relative overflow-hidden">

      {/* Watermark */}

      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">

        <h1 className="text-[120px] font-extrabold text-black opacity-5 rotate-[-20deg] select-none">
          NEP SHOP
        </h1>

      </div>

      {/* Navbar */}

      <nav className="relative z-10 bg-orange-500 text-white px-8 py-4 flex justify-between items-center shadow-md">

        <h1 className="text-3xl font-bold">
          Nep Shop
        </h1>

        <div className="flex items-center gap-6">

          {/* Search Bar */}

          <div className="flex bg-white rounded-lg overflow-hidden">

            <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="px-4 py-2 text-black outline-none w-64"
/>
            <button className="bg-black px-4">
              🔍
            </button>

          </div>

          {/* Navigation */}

          <div className="flex gap-6 text-lg items-center">

  <button>Home</button>

  <button>Products</button>

  {!userInfo ? (

    <>
      <Link to="/register">
        <button>Register</button>
      </Link>

      <Link to="/login">
        <button>Login</button>
      </Link>
    </>

  ) : (

    <>
      <span className="font-bold">
        👤 {userInfo.name}
      </span>

      {/* CUSTOMER */}

      {userInfo.role === "customer" && (
        <Link to="/become-seller">
          <button>
            Become Seller
          </button>
        </Link>
      )}

      {/* SELLER */}

      {userInfo.role === "seller" &&
        userInfo.isApproved === true && (
          <Link to="/seller">
            <button>
              Seller Dashboard
            </button>
          </Link>
        )}

      {/* SUPER ADMIN */}

      {userInfo.role === "superadmin" && (
        <Link to="/admin">
          <button>
            Admin
          </button>
        </Link>
      )}

      <Link to="/my-orders">
        <button>
          My Orders
        </button>
      </Link>

      <button
        onClick={() => {

          localStorage.removeItem(
            "userInfo"
          );

          window.location.reload();

        }}
      >
        Logout
      </button>
    </>

  )}

  <Link to="/cart">
    <button>
      Cart 🛒
    </button>
  </Link>

</div>

        </div>

      </nav>

      {/* Hero Section */}

      <div className="relative z-10 flex flex-col items-center justify-center text-center py-24 px-6">

        <h1 className="text-6xl font-extrabold text-gray-800 mb-6">
          Welcome to Nep Shop 🔥
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mb-8">
          Nepal’s modern ecommerce platform for electronics,
          fashion, gadgets, and smart shopping.
        </p>

        <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-xl font-semibold transition">
          Shop Now
        </button>

      </div>

      {/* Categories */}

      <div className="relative z-10 px-10 pb-16">

        <h2 className="text-4xl font-bold mb-10 text-gray-800">
          Shop by Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
  "All",
  "Mobiles",
  "Laptops",
  "Shoes",
  "Accessories",
  "TVs",
  "Cameras",
  "Gaming",
  "Wearables",
].map((category, index) => (

  <div
    key={index}
    onClick={() =>
      setSelectedCategory(category)
    }
    className={`bg-white shadow-md rounded-2xl p-8 text-center text-2xl font-bold transition duration-300 cursor-pointer

    ${
      selectedCategory === category
        ? "bg-orange-500 text-white"
        : "hover:bg-orange-500 hover:text-white"
    }`}
  >
    {category}
  </div>

))}

        </div>

      </div>
      {/* New Arrivals */}

<div className="relative z-10 px-10 pb-20">

  <h2 className="text-4xl font-bold mb-10 text-gray-800">
    🆕 New Arrivals
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

    {newArrivals.map((product) => (

      <Link
        key={product._id}
        to={`/product/${product._id}`}
        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition"
      >

        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover"
        />

        <div className="p-4">

          <h3 className="font-bold text-lg">
            {product.name}
          </h3>

          <p className="text-green-500 font-semibold">
            Newly Added
          </p>

          <p className="text-orange-500 font-bold">
            Rs. {Number(product.price).toLocaleString()}
          </p>

        </div>

      </Link>

    ))}

  </div>
 </div>
{/* Statistics Section */}

<div className="relative z-10 px-10 pb-16">

  <div className="grid md:grid-cols-4 gap-6">

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <h2 className="text-4xl font-bold text-orange-500">
        {products.length}+
      </h2>
      <p>Products</p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <h2 className="text-4xl font-bold text-green-500">
        100+
      </h2>
      <p>Orders</p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <h2 className="text-4xl font-bold text-purple-500">
        20+
      </h2>
      <p>Sellers</p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <h2 className="text-4xl font-bold text-blue-500">
        500+
      </h2>
      <p>Customers</p>
    </div>

  </div>

</div>
 {/* Top Rated Products */}

      <div className="relative z-10 px-10 pb-20">

        <h2 className="text-4xl font-bold mb-10 text-gray-800">
          🌟 Top Rated Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {topRatedProducts.map((product) => (

            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition"
            >

              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-4">

                <h3 className="font-bold text-lg">
                  {product.name}
                </h3>

                <p className="text-yellow-500">
                  {renderStars(product.rating)}
                </p>

                <p className="text-orange-500 font-bold">
                  Rs. {Number(product.price).toLocaleString()}
                </p>

              </div>

            </Link>

          ))}

        </div>

     

    </div>

      {/* Products Section */}

      <div className="relative z-10 px-10 pb-20">

        <h2 className="text-4xl font-bold mb-10 text-gray-800">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

       {products
  .filter((product) =>
    selectedCategory === "All"
      ? true
      : product.category?.trim().toLowerCase() ===
        selectedCategory.trim().toLowerCase()
  )
  .map((product, index) => (
            <Link
              to={`/product/${product._id}`}
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300 block"
            >

              <img
                src={product.image}
                alt={product.name}
                className="h-60 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="text-2xl font-bold mb-2">
                  {product.name}
                </h3>

                <div className="flex items-center mb-2">

  <span className="text-yellow-500 text-xl">
    {renderStars(product.rating)}
  </span>

  <span className="ml-2 text-gray-500">
    ({product.rating?.toFixed(1) || "0.0"})
  </span>

  <span className="ml-2 text-gray-500">
    • {product.numReviews || 0} Reviews
  </span>

</div>

                <div className="mb-3">

                  {product.countInStock > 0 ? (

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      In Stock
                    </span>

                  ) : (

                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                      Out of Stock
                    </span>

                  )}

                </div>

                <p className="text-gray-600 mb-4">
                  Premium quality product for modern lifestyle.
                </p>

                <div className="flex justify-between items-center">

                  <span className="text-orange-500 font-bold text-2xl">
                   Rs. {Number(product.price).toLocaleString()}
                  </span>

                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-semibold transition">
                    Buy Now
                  </button>

                </div>

              </div>

            </Link>

          ))}

                </div>

      </div>
{/* Why Choose NepShop */}

<div className="relative z-10 px-10 pb-20">

  <h2 className="text-4xl font-bold text-center mb-12">
    Why Choose NepShop?
  </h2>

  <div className="grid md:grid-cols-4 gap-8">

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <div className="text-5xl mb-4">🔒</div>
      <h3 className="font-bold text-xl mb-2">
        Secure Payments
      </h3>
      <p>
        Safe payments through Khalti.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <div className="text-5xl mb-4">🏪</div>
      <h3 className="font-bold text-xl mb-2">
        Multi-Vendor Marketplace
      </h3>
      <p>
        Multiple sellers can manage products.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <div className="text-5xl mb-4">🚚</div>
      <h3 className="font-bold text-xl mb-2">
        Fast Delivery
      </h3>
      <p>
        Efficient order processing system.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
      <div className="text-5xl mb-4">⭐</div>
      <h3 className="font-bold text-xl mb-2">
        Verified Sellers
      </h3>
      <p>
        Trusted approved sellers.
      </p>
    </div>

  </div>

</div>
     
</div>
  );
}

export default HomePage;