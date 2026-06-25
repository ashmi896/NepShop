import { useEffect, useState } from "react";
import axios from "axios";

function SellerDashboard() {

  const [stats, setStats] =
    useState({
      totalProducts: 0,
      totalSales: 0,
      totalCommission: 0,
      totalEarnings: 0,
    });

  useEffect(() => {

    const fetchStats =
      async () => {

        try {

          const userInfo =
            JSON.parse(
              localStorage.getItem(
                "userInfo"
              )
            );

          const { data } =
            await axios.get(
              `http://localhost:5000/api/products/seller/${userInfo._id}`
            );

          const totalProducts =
            data.length;

          const totalSales =
            data.reduce(
              (acc, item) =>
                acc +
                Number(
                  item.price
                ),
              0
            );

          const totalCommission =
            data.reduce(
              (acc, item) =>
                acc +
                Number(
                  item.platformCommission || 0
                ),
              0
            );

          const totalEarnings =
            data.reduce(
              (acc, item) =>
                acc +
                Number(
                  item.sellerEarnings || 0
                ),
              0
            );

          setStats({
            totalProducts,
            totalSales,
            totalCommission,
            totalEarnings,
          });

        } catch (error) {

          console.log(error);

        }

      };

    fetchStats();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Seller Dashboard 🏪
      </h1>

      {/* ANALYTICS */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold">
            Products
          </h2>
          <p className="text-4xl mt-3">
            {stats.totalProducts}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold">
            Total Sales
          </h2>
          <p className="text-3xl mt-3">
            Rs.{" "}
            {stats.totalSales.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold">
            Commission
          </h2>
          <p className="text-3xl mt-3 text-red-500">
            Rs.{" "}
            {stats.totalCommission.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold">
            Earnings
          </h2>
          <p className="text-3xl mt-3 text-green-600">
            Rs.{" "}
            {stats.totalEarnings.toLocaleString()}
          </p>
        </div>

      </div>

      {/* ACTIONS */}

      <div className="grid md:grid-cols-4 gap-6">

        <a
          href="/seller/add-product"
          className="bg-orange-500 text-white p-6 rounded-2xl text-center text-xl font-bold"
        >
          ➕ Add Product
        </a>

        <a
          href="/seller/products"
          className="bg-blue-500 text-white p-6 rounded-2xl text-center text-xl font-bold"
        >
          📦 My Products
        </a>

        <a
          href="/seller/orders"
          className="bg-green-500 text-white p-6 rounded-2xl text-center text-xl font-bold"
        >
          🧾 My Orders
        </a>

        <a
          href="/seller/revenue"
          className="bg-purple-500 text-white p-6 rounded-2xl text-center text-xl font-bold"
        >
          💰 Revenue
        </a>

      </div>

    </div>

  );

}

export default SellerDashboard;