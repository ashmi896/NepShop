import { useEffect, useState } from "react";
import axios from "axios";

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/orders"
      );

      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (
    orderId,
    status
  ) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${orderId}/status`,
        { status }
      );

      fetchOrders();

      alert(
        "Order status updated successfully ✅"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to update status ❌"
      );

    }
  };

  const markAsPaid = async (
    orderId
  ) => {
    try {

      await axios.put(
        `http://localhost:5000/api/orders/${orderId}/pay`
      );

      fetchOrders();

      alert(
        "Order marked as paid ✅"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to update payment ❌"
      );

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Orders Management 📦
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8 overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-gray-100">

              <th className="p-4 text-left">
                Order ID
              </th>

              <th className="p-4 text-left">
                City
              </th>

              <th className="p-4 text-left">
                Country
              </th>

              <th className="p-4 text-left">
                Total
              </th>

              <th className="p-4 text-left">
                Payment Method
              </th>

              <th className="p-4 text-left">
                Payment
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Details
              </th>

              <th className="p-4 text-left">
                Date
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

                <td className="p-4">
                  {order.shippingAddress?.city}
                </td>

                <td className="p-4">
                  {order.shippingAddress?.country}
                </td>

                <td className="p-4 font-bold text-orange-500">
                  Rs.{" "}
                  {Number(
                    order.totalPrice
                  ).toLocaleString()}
                </td>

                <td className="p-4">
                  {order.paymentMethod ||
                    "Cash on Delivery"}
                </td>

                <td className="p-4">

                  {order.isPaid ? (

                    <span className="bg-green-500 text-white px-3 py-1 rounded-full">
                      Paid
                    </span>

                  ) : (

                    <div className="flex items-center gap-3">

                      <span className="bg-red-500 text-white px-3 py-1 rounded-full">
                        Unpaid
                      </span>

                      <button
                        onClick={() =>
                          markAsPaid(
                            order._id
                          )
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg"
                      >
                        Mark Paid
                      </button>

                    </div>

                  )}

                </td>

                <td className="p-4">

                  <select
                    value={
                      order.status ||
                      "Pending"
                    }
                    onChange={(e) =>
                      updateStatus(
                        order._id,
                        e.target.value
                      )
                    }
                    className={`px-3 py-2 rounded-lg text-white font-semibold ${
                      order.status ===
                      "Pending"
                        ? "bg-yellow-500"
                        : order.status ===
                          "Processing"
                        ? "bg-blue-500"
                        : "bg-green-500"
                    }`}
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Processing">
                      Processing
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                  </select>

                </td>

                <td className="p-4">

                  <a
                    href={`/admin/orders/${order._id}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
                  >
                    View
                  </a>

                </td>

                <td className="p-4">
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminOrdersPage;