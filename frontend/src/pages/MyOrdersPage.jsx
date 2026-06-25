import { useEffect, useState } from "react";
import axios from "axios";

function MyOrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userInfo = JSON.parse(
          localStorage.getItem("userInfo")
        );

        const { data } = await axios.get(
          `http://localhost:5000/api/orders/user/${userInfo._id}`
        );

        setOrders(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        My Orders 📦
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8 overflow-x-auto">

        {orders.length === 0 ? (

          <h2 className="text-2xl text-center">
            No Orders Found
          </h2>

        ) : (

          <table className="w-full">

            <thead>

              <tr className="bg-gray-100">

                <th className="p-4 text-left">
                  Order ID
                </th>

                <th className="p-4 text-left">
                  Total
                </th>

                <th className="p-4 text-left">
                  Payment
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Date
                </th>

                <th className="p-4 text-left">
                  Details
                </th>

              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr
                  key={order._id}
                  className="border-b"
                >

                  <td className="p-4">
                    {order._id.slice(0, 8)}
                  </td>

                  <td className="p-4 font-bold text-orange-500">
                    Rs.{" "}
                    {Number(
                      order.totalPrice
                    ).toLocaleString()}
                  </td>

                  <td className="p-4">

                    {order.isPaid ? (

                      <span className="bg-green-500 text-white px-3 py-1 rounded-full">
                        Paid
                      </span>

                    ) : (

                      <span className="bg-red-500 text-white px-3 py-1 rounded-full">
                        Unpaid
                      </span>

                    )}

                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        order.status === "Pending"
                          ? "bg-yellow-500"
                          : order.status === "Processing"
                          ? "bg-blue-500"
                          : "bg-green-500"
                      }`}
                    >
                      {order.status}
                    </span>

                  </td>

                  <td className="p-4">
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-4">

                    <a
                      href={`/my-orders/${order._id}`}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                    >
                      View
                    </a>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>
  );
}

export default MyOrdersPage;