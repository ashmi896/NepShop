import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
const [chartData, setChartData] =
  useState([]);

  const [stats, setStats] = useState({
  products: 0,
  users: 0,
  sellers: 0,
  orders: 0,
  revenue: 0,
  platformCommission: 0,
  sellerEarnings: 0,
});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/products"
        );

        setProducts(data);

        const statsData = await axios.get(
          "http://localhost:5000/api/dashboard/stats"
        );

        setStats(statsData.data);
        const chartResponse =
  await axios.get(
    "http://localhost:5000/api/dashboard/revenue-chart"
  );

setChartData(
  chartResponse.data
);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const deleteHandler = async (id) => {
  if (window.confirm("Delete this product?")) {
    try {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`
      );

      setProducts(
        products.filter(
          (product) => product._id !== id
        )
      );
    } catch (error) {
      console.log(error);
    }
  }
};
console.log("Chart Data:", chartData);
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}

      <div className="w-64 bg-black text-white p-6">
        <h1 className="text-3xl font-bold mb-10">
          Admin Panel
        </h1>

        <div className="space-y-6 text-lg">
          <a
            href="/admin"
            className="block hover:text-orange-400"
          >
            Dashboard
          </a>

          <a
            href="/admin"
            className="block hover:text-orange-400"
          >
            Products
          </a>

          <a
            href="/admin/orders"
            className="block hover:text-orange-400"
          >
            Orders
          </a>

          <a
            href="/admin/users"
            className="block hover:text-orange-400"
          >
            Users
          </a>

          <button className="block hover:text-orange-400">
            Analytics
          </button>
        </div>
      </div>

      {/* Main Content */}

      <div className="flex-1 p-10">
        <h1 className="text-5xl font-bold mb-10">
          Dashboard Overview 📊
        </h1>

        {/* Stats Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-6 mb-10">
          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-orange-500">
            <h2 className="text-xl font-semibold mb-2">
              📦 Products
            </h2>

            <p className="text-5xl font-bold text-orange-500">
              {stats.products}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-500">
            <h2 className="text-xl font-semibold mb-2">
              🛒 Orders
            </h2>

            <p className="text-5xl font-bold text-green-500">
              {stats.orders}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-blue-500">
            <h2 className="text-xl font-semibold mb-2">
              👥 Users
            </h2>

            <p className="text-5xl font-bold text-blue-500">
              {stats.users}
            </p>
          </div>
<div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-pink-500">
  <h2 className="text-xl font-semibold mb-2">
    🏪 Sellers
  </h2>

  <p className="text-5xl font-bold text-pink-500">
    {stats.sellers}
  </p>
</div>

<div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-red-500">
  <h2 className="text-xl font-semibold mb-2">
    🏦 Commission
  </h2>

  <p className="text-3xl font-bold text-red-500">
    Rs.{" "}
    {Number(
      stats.platformCommission
    ).toLocaleString()}
  </p>
</div>

<div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-500">
  <h2 className="text-xl font-semibold mb-2">
    💵 Seller Earnings
  </h2>

  <p className="text-3xl font-bold text-green-500">
    Rs.{" "}
    {Number(
      stats.sellerEarnings
    ).toLocaleString()}
  </p>
</div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-purple-500">
            <h2 className="text-xl font-semibold mb-2">
              💰 Revenue
            </h2>

            <p className="text-4xl font-bold text-purple-500">
              Rs. {stats.revenue}
            </p>
          </div>
        </div>

        {/* Quick Actions */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <a
            href="/admin/add-product"
            className="bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-2xl shadow-lg text-center text-xl font-bold"
          >
            ➕ Add Product
          </a>

          <a
            href="/admin/orders"
            className="bg-green-500 hover:bg-green-600 text-white p-6 rounded-2xl shadow-lg text-center text-xl font-bold"
          >
            📦 Manage Orders
          </a>

          <a
            href="/admin/users"
            className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-2xl shadow-lg text-center text-xl font-bold"
          >
            👥 Manage Users
          </a>
          <a
  href="/admin/seller-requests"
  className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-2xl shadow-lg text-center text-xl font-bold"
>
  🏪 Seller Requests
</a>
<a
  href="/admin/coupons"
  className="bg-yellow-500 hover:bg-yellow-600 text-white p-6 rounded-2xl shadow-lg text-center text-xl font-bold"
>
  🎟️ Manage Coupons
</a>
        </div>
{/* Revenue Analytics */}

<div className="bg-white p-8 rounded-2xl shadow-lg mb-10">
  <div className="flex justify-between items-center mb-6">
    <h2 className="text-3xl font-bold">
      Revenue Analytics 📈
    </h2>

    <div>
      <p className="text-gray-500">
        Total Revenue
      </p>

      <p className="text-2xl font-bold text-orange-500">
        Rs. {Number(stats.revenue).toLocaleString()}
      </p>
    </div>
  </div>

  <div className="space-y-4">
    {chartData.map((item, index) => (
      <div key={index}>
        <div className="flex justify-between mb-1">
          <span className="font-semibold">
            {item.month}
          </span>

          <span className="font-bold text-orange-500">
            Rs. {item.revenue.toLocaleString()}
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-6">
          <div
            className="bg-orange-500 h-6 rounded-full"
            style={{
              width: `${
                (item.revenue /
                  Math.max(
                    ...chartData.map(
                      (d) => d.revenue
                    )
                  )) *
                100
              }%`,
            }}
          />
        </div>
      </div>
    ))}
  </div>
</div>
        {/* Product Management */}

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">
              Product Management
            </h2>

            <a
              href="/admin/add-product"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold"
            >
              + Add Product
            </a>
          </div>

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-4">Image</th>
                <th className="p-4">Name</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b"
                >
                  <td className="p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </td>

                  <td className="p-4 font-semibold">
                    {product.name}
                  </td>

                  <td className="p-4 text-orange-500 font-bold">
                    Rs. {product.price}
                  </td>

                  <td className="p-4">
                    {product.countInStock > 0
                      ? "In Stock"
                      : "Out of Stock"}
                  </td>

                  <td className="p-4 space-x-3">
                    <a
                      href={`/admin/product/${product._id}/edit`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </a>

                    <button
                      onClick={() =>
                        deleteHandler(product._id)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;