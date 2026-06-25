import { useEffect, useState } from "react";
import axios from "axios";

function SellerProductsPage() {

  const [products, setProducts] =
    useState([]);
const deleteProduct = async (id) => {

  if (
    !window.confirm(
      "Delete this product?"
    )
  ) {
    return;
  }

  try {

    await axios.delete(
      `http://localhost:5000/api/products/${id}`
    );

    setProducts(
      products.filter(
        (p) => p._id !== id
      )
    );

    alert(
      "Product deleted successfully"
    );

  } catch (error) {

    console.log(error);

  }

};
  useEffect(() => {

    const fetchProducts =
      async () => {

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

console.log("Seller ID:", userInfo._id);
console.log("Products:", data);

        setProducts(data);

      };

    fetchProducts();

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        My Products 📦
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {products.map(
          (product) => (

            <div
              key={product._id}
              className="bg-white p-6 rounded-2xl shadow"
            >

              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover rounded-lg mb-4"
              />

              <h2 className="text-2xl font-bold">
                {product.name}
              </h2>

              <p>
                Rs.
                {product.price}
              </p>

              <p>
                Stock:
                {
                  product.countInStock
                }
              </p>
<div className="flex gap-3 mt-4">

  <a
    href={`/admin/product/${product._id}/edit`}
    className="bg-yellow-500 text-white px-4 py-2 rounded"
  >
    ✏️ Edit
  </a>

  <button
    onClick={() =>
      deleteProduct(product._id)
    }
    className="bg-red-500 text-white px-4 py-2 rounded"
  >
    🗑 Delete
  </button>

</div>
            </div>

          )
        )}

      </div>

    </div>
  );
}

export default SellerProductsPage;