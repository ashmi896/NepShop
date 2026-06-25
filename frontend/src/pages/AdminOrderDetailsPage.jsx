import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function AdminOrderDetailsPage() {

  const { id } = useParams();

  const [order, setOrder] =
    useState(null);

  const [location, setLocation] =
    useState("");

  const [status, setStatus] =
    useState("");

  useEffect(() => {

    const fetchOrder =
      async () => {

        try {

          const { data } =
            await axios.get(
              `http://localhost:5000/api/orders/${id}`
            );

          setOrder(data);

          setLocation(
            data.trackingLocation ||
              "Warehouse"
          );

          setStatus(
            data.status ||
              "Pending"
          );

        } catch (error) {

          console.log(error);

        }

      };

    fetchOrder();

  }, [id]);

  const updateTrackingHandler =
    async () => {

      try {

        const { data } =
          await axios.put(
            `http://localhost:5000/api/orders/${id}/tracking`,
            {
              location,
              status,
            }
          );

        setOrder(data);

        alert(
          "Tracking Updated 🚚"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Update Failed"
        );

      }

    };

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
        Order Details 📦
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
          {order.status}
        </p>

        <p>
          <strong>Current Location:</strong>{" "}
          {order.trackingLocation ||
            "Warehouse"}
        </p>

        <p>
          <strong>Payment Status:</strong>{" "}
          {order.isPaid
            ? "Paid ✅"
            : "Unpaid ❌"}
        </p>

        <p>
          <strong>Payment Method:</strong>{" "}
          {order.paymentMethod ||
            "Cash on Delivery"}
        </p>

        <p>
          <strong>Total:</strong>{" "}
          Rs.{" "}
          {Number(
            order.totalPrice
          ).toLocaleString()}
        </p>

        {/* TRACKING MANAGEMENT */}

        <div className="mt-8 border-t pt-6">

          <h3 className="text-xl font-bold mb-4">
            Tracking Management 🚚
          </h3>

          <select
            value={location}
            onChange={(e) =>
              setLocation(
                e.target.value
              )
            }
            className="border p-3 rounded w-full mb-4"
          >

            <option>
              Warehouse
            </option>

            <option>
              Birgunj Hub
            </option>

            <option>
              Hetauda Hub
            </option>

            <option>
              Kathmandu Hub
            </option>

            <option>
              Delivered
            </option>

          </select>

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="border p-3 rounded w-full mb-4"
          >

            <option>
              Pending
            </option>

            <option>
              Processing
            </option>

            <option>
              Shipped
            </option>

            <option>
              Delivered
            </option>

          </select>

          <button
            onClick={
              updateTrackingHandler
            }
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
          >
            Update Tracking
          </button>

        </div>

      </div>

      {/* SHIPPING ADDRESS */}

      <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">

        <h2 className="text-2xl font-bold mb-5">
          Shipping Address
        </h2>

        <p>
          {
            order.shippingAddress
              ?.address
          }
        </p>

        <p>
          {
            order.shippingAddress
              ?.city
          }
        </p>

        <p>
          {
            order.shippingAddress
              ?.postalCode
          }
        </p>

        <p>
          {
            order.shippingAddress
              ?.country
          }
        </p>

      </div>

      {/* TRACKING HISTORY */}

      <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">

        <h2 className="text-2xl font-bold mb-5">
          Tracking History 📍
        </h2>

        {order.trackingHistory
          ?.length > 0 ? (

          order.trackingHistory.map(
            (
              item,
              index
            ) => (

              <div
                key={index}
                className="border-b py-3"
              >

                <p>
                  📍{" "}
                  {
                    item.location
                  }
                </p>

                <p>
                  Status:{" "}
                  {
                    item.status
                  }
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
            No tracking
            history available.
          </p>

        )}

      </div>

      {/* PRODUCTS */}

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
                  {item.qty}
                </p>

                <p>
                  Price: Rs.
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

export default AdminOrderDetailsPage;