import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function MyOrderDetailsPage() {

  const { id } = useParams();

  const [order, setOrder] =
    useState(null);

  useEffect(() => {

    const fetchOrder =
      async () => {

        try {

          const { data } =
            await axios.get(
              `http://localhost:5000/api/orders/${id}`
            );

          setOrder(data);

        } catch (error) {

          console.log(error);

        }

      };

    fetchOrder();

  }, [id]);

  if (!order) {

    return (
      <div className="p-10 text-2xl">
        Loading...
      </div>
    );

  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Order Tracking 🚚
      </h1>

      {/* ORDER INFO */}

      <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">

        <h2 className="text-2xl font-bold mb-5">
          Order Information
        </h2>

        <p>
          <strong>Order ID:</strong>{" "}
          {order._id}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span className="text-orange-500 font-bold">
            {order.status}
          </span>
        </p>

        <p>
          <strong>Current Location:</strong>{" "}
          <span className="text-blue-600 font-bold">
            📍 {order.trackingLocation || "Warehouse"}
          </span>
        </p>

        <p>
          <strong>Payment:</strong>{" "}
          {order.isPaid
            ? "Paid ✅"
            : "Unpaid ❌"}
        </p>

        <p>
          <strong>Total:</strong>{" "}
          Rs.{" "}
          {Number(
            order.totalPrice
          ).toLocaleString()}
        </p>

      </div>

      {/* TRACKING HISTORY */}

      <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">

        <h2 className="text-2xl font-bold mb-5">
          Tracking History 📍
        </h2>

        {order.trackingHistory &&
        order.trackingHistory.length > 0 ? (

          order.trackingHistory.map(
            (
              item,
              index
            ) => (

              <div
                key={index}
                className="border-l-4 border-orange-500 pl-4 py-4 mb-4 bg-gray-50 rounded"
              >

                <h3 className="font-bold text-lg">
                  📍 {item.location}
                </h3>

                <p>
                  Status:
                  {" "}
                  {item.status}
                </p>

                <p className="text-sm text-gray-500">

                  {new Date(
                    item.updatedAt
                  ).toLocaleString()}

                </p>

              </div>

            )
          )

        ) : (

          <p>
            No tracking updates yet.
          </p>

        )}

      </div>

      {/* SHIPPING ADDRESS */}

      <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">

        <h2 className="text-2xl font-bold mb-5">
          Shipping Address
        </h2>

        <p>
          {order.shippingAddress?.address}
        </p>

        <p>
          {order.shippingAddress?.city}
        </p>

        <p>
          {order.shippingAddress?.postalCode}
        </p>

        <p>
          {order.shippingAddress?.country}
        </p>

      </div>

      {/* ORDERED PRODUCTS */}

      <div className="bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold mb-5">
          Ordered Products
        </h2>

        {order.orderItems.map(
          (item) => (

            <div
              key={item._id}
              className="flex items-center gap-5 border-b py-4"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div>

                <h3 className="font-bold text-xl">
                  {item.name}
                </h3>

                <p>
                  Quantity:
                  {" "}
                  {item.qty}
                </p>

                <p>
                  Price:
                  {" "}
                  Rs.
                  {Number(
                    item.price
                  ).toLocaleString()}
                </p>

              </div>

            </div>

          )
        )}

      </div>

    </div>

  );

}

export default MyOrderDetailsPage;