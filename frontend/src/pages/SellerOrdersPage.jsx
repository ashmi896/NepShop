import { useEffect, useState } from "react";
import axios from "axios";

function SellerOrdersPage() {

  const [orders, setOrders] =
    useState([]);

  useEffect(() => {

    const fetchOrders =
      async () => {

        const userInfo =
          JSON.parse(
            localStorage.getItem(
              "userInfo"
            )
          );

        const { data } =
          await axios.get(
            `http://localhost:5000/api/orders/seller/${userInfo._id}`
          );
console.log("Seller Orders:", data);
        setOrders(data);

      };

    fetchOrders();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Seller Orders 🧾
      </h1>

      <div className="bg-white rounded-xl p-8 shadow">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4">
                Customer
              </th>

              <th className="p-4">
                Total
              </th>

              <th className="p-4">
                Status
              </th>

              <th className="p-4">
                Date
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.map(
              (order) => (

                <tr
                  key={order._id}
                  className="border-b"
                >

                  <td className="p-4">
                    {
                      order.user
                        ?.name
                    }
                  </td>

                  <td className="p-4">
                    Rs.
                    {
                      order.totalPrice
                    }
                  </td>

                  <td className="p-4">
                    {
                      order.status
                    }
                  </td>

                  <td className="p-4">
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default SellerOrdersPage;