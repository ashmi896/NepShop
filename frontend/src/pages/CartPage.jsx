import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CartPage() {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {

    const items =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(items);

  }, []);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price,
    0
  );

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Shopping Cart 🛒
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-3xl font-semibold mb-6">
          Cart Items
        </h2>

        {cartItems.length === 0 ? (

          <p className="text-gray-500 text-xl">
            No items added yet.
          </p>

        ) : (

          <div className="space-y-6">

            {cartItems.map((item, index) => (

              <div
                key={index}
                className="flex items-center justify-between border-b pb-5"
              >

                <div className="flex items-center gap-5">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-xl"
                  />

                  <div>

                    <h3 className="text-2xl font-bold">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-lg">
                      Rs. {Number(item.price).toLocaleString()}
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => {

                    const updatedCart =
                      cartItems.filter(
                        (_, i) => i !== index
                      );

                    setCartItems(updatedCart);

                    localStorage.setItem(
                      "cart",
                      JSON.stringify(updatedCart)
                    );

                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                >
                  Remove
                </button>

              </div>

            ))}

            {/* Total Price */}

            <div className="border-t pt-6 mt-6 flex justify-between items-center">

              <h2 className="text-3xl font-bold">
                Total:
              </h2>

              <h2 className="text-3xl font-bold text-orange-500">
                Rs. {totalPrice}
              </h2>

            </div>

            {/* Checkout Button */}

            <Link to="/checkout">

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-xl font-bold mt-6">

                Proceed To Checkout

              </button>

            </Link>

          </div>

        )}

      </div>

    </div>

  );

}

export default CartPage;