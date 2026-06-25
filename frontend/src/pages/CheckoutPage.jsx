import { useEffect, useState } from "react";
import axios from "axios";

function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");
const [couponCode, setCouponCode] =
  useState("");

const [discount, setDiscount] =
  useState(0);

const [couponApplied, setCouponApplied] =
  useState(false);
  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(items);
  }, []);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + Number(item.price),
    0
  );
const finalTotal =
  totalPrice - discount;
  const applyCouponHandler =
  async () => {

    if (!couponCode) {

      alert(
        "Enter Coupon Code"
      );

      return;

    }

    try {

      const { data } =
        await axios.get(
          `http://localhost:5000/api/coupons/${couponCode}`
        );

      const discountAmount =
        (
          totalPrice *
          data.discountPercentage
        ) / 100;

      setDiscount(
        discountAmount
      );

      setCouponApplied(true);

      alert(
        `Coupon Applied! ${data.discountPercentage}% Off 🎉`
      );

    } catch (error) {

      alert(
        error.response?.data
          ?.message ||
          "Invalid Coupon ❌"
      );

    }

  };
 const placeOrderHandler = async () => {

  if (
    !address ||
    !city ||
    !postalCode ||
    !country
  ) {
    alert("Please fill all fields ❌");
    return;
  }

  if (postalCode.length < 4) {
    alert("Invalid Postal Code ❌");
    return;
  }

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  // KHALTI PAYMENT
  if (paymentMethod === "Khalti") {

  localStorage.setItem(
    "pendingOrder",
    JSON.stringify({
      user: userInfo?._id,

      orderItems: cartItems.map(
        (item) => ({
          name: item.name,
          qty: 1,
          image: item.image,
          price: item.price,
          product: item._id,
        })
      ),

      shippingAddress: {
        address,
        city,
        postalCode,
        country,
      },

      paymentMethod: "Khalti",

     totalPrice: finalTotal,

      isPaid: true,
    })
  );

  window.location.href =
    "/khalti-payment";

  return;
}

  // CASH ON DELIVERY
  try {

    await axios.post(
      "http://localhost:5000/api/orders",
      {
        user:
          userInfo?._id,

        orderItems:
          cartItems.map(
            (item) => ({
              name:
                item.name,
              qty: 1,
              image:
                item.image,
              price:
                item.price,
              product:
                item._id,
            })
          ),

        shippingAddress: {
          address,
          city,
          postalCode,
          country,
        },

        paymentMethod:
          "Cash on Delivery",

        totalPrice: finalTotal,

        isPaid: false,
      }
    );

    localStorage.removeItem(
      "cart"
    );

    alert(
      "Order Placed Successfully 🎉"
    );

    window.location.href =
      "/";

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data
        ?.message ||
        "Order Failed ❌"
    );

  }

};

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Checkout 💳
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Shipping Address */}

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-3xl font-bold mb-6">
            Shipping Address
          </h2>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Address"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="text"
              placeholder="Postal Code"
              value={postalCode}
              onChange={(e) =>
                setPostalCode(
                  e.target.value
                )
              }
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="text"
              placeholder="Country"
              value={country}
              onChange={(e) =>
                setCountry(
                  e.target.value
                )
              }
              className="w-full border p-4 rounded-lg"
            />

            {/* Payment Method */}

            <div className="mt-6">

              <h3 className="text-xl font-bold mb-3">
                Payment Method
              </h3>

              <div className="space-y-3">

                <label className="flex items-center gap-3">

                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={
                      paymentMethod ===
                      "Cash on Delivery"
                    }
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value
                      )
                    }
                  />

                  Cash on Delivery

                </label>

                <label className="flex items-center gap-3">

                  <input
                    type="radio"
                    name="payment"
                    value="Khalti"
                    checked={
                      paymentMethod ===
                      "Khalti"
                    }
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value
                      )
                    }
                  />

                  Khalti

                </label>

              </div>

            </div>

          </div>

        </div>

        {/* Order Summary */}

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-3xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="space-y-5">

            {cartItems.map(
              (item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 border-b pb-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div>

                    <h3 className="font-bold text-lg">
                      {item.name}
                    </h3>

                    <p className="text-gray-500">
                      Rs.{" "}
                      {Number(
                        item.price
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>
              )
            )}

            <div className="border-t pt-4">

  <h3 className="font-bold mb-3">
    Coupon Code
  </h3>

  <div className="flex gap-2">

    <input
      type="text"
      placeholder="WELCOME10"
      value={couponCode}
      onChange={(e) =>
        setCouponCode(e.target.value)
      }
      className="flex-1 border p-3 rounded-lg"
    />

    <button
      onClick={applyCouponHandler}
      className="bg-green-500 text-white px-5 rounded-lg"
    >
      Apply
    </button>

  </div>

  {couponApplied && (

    <div className="mt-3 text-green-600 font-bold">

      Discount:
      Rs.{" "}
      {Number(discount).toLocaleString()}

    </div>

  )}

</div>

<div className="flex justify-between pt-6 border-t">

  <h2 className="text-3xl font-bold">
    Total
  </h2>

  <div className="text-right">

    <p className="text-gray-500">
      Subtotal:
      Rs.{" "}
      {Number(totalPrice).toLocaleString()}
    </p>

    <p className="text-green-600">
      Discount:
      Rs.{" "}
      {Number(discount).toLocaleString()}
    </p>

    <h2 className="text-3xl font-bold text-orange-500">
      Rs.{" "}
      {Number(finalTotal).toLocaleString()}
    </h2>

  </div>

</div>

            <button
              onClick={placeOrderHandler}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-xl font-bold mt-6"
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CheckoutPage;