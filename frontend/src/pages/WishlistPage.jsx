import { useEffect, useState } from "react";

function WishlistPage() {
  const [wishlistItems, setWishlistItems] =
    useState([]);

  useEffect(() => {
    const items =
      JSON.parse(
        localStorage.getItem("wishlist")
      ) || [];

    setWishlistItems(items);
  }, []);

  const removeHandler = (index) => {
    const updated =
      wishlistItems.filter(
        (_, i) => i !== index
      );

    setWishlistItems(updated);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold mb-10">
        Wishlist ❤️
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-lg">

        {wishlistItems.length === 0 ? (
          <p className="text-xl text-gray-500">
            No wishlist items yet.
          </p>
        ) : (
          <div className="space-y-5">
            {wishlistItems.map(
              (item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-4"
                >
                  <div className="flex gap-4 items-center">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <div>
                      <h2 className="font-bold text-xl">
                        {item.name}
                      </h2>

                      <p>
                        Rs. {Number(item.price).toLocaleString()}
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={() =>
                      removeHandler(index)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Remove
                  </button>
                </div>
              )
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default WishlistPage;