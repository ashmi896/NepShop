import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EditProductPage() {

  const { id } = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [countInStock, setCountInStock] = useState("");

  useEffect(() => {

    const fetchProduct = async () => {

      const { data } = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );

      setName(data.name);
      setPrice(data.price);
      setImage(data.image);
      setDescription(data.description);
      setCountInStock(data.countInStock);

    };

    fetchProduct();

  }, [id]);

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:5000/api/products/${id}`,
        {
          name,
          price,
          image,
          description,
          countInStock,
        }
      );

      alert("Product Updated 🔥");

      window.location.href = "/admin";

    } catch (error) {

      alert("Update Failed ❌");

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-10">

      <form
        onSubmit={submitHandler}
        className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-2xl"
      >

        <h1 className="text-5xl font-bold mb-8 text-center">
          Edit Product ✏️
        </h1>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-4 rounded-lg mb-4"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-4 rounded-lg mb-4"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full border p-4 rounded-lg mb-4"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-4 rounded-lg mb-4 h-32"
        />

        <input
          type="number"
          placeholder="Stock Quantity"
          value={countInStock}
          onChange={(e) =>
            setCountInStock(e.target.value)
          }
          className="w-full border p-4 rounded-lg mb-6"
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg text-xl font-semibold"
        >
          Update Product
        </button>

      </form>

    </div>

  );
}

export default EditProductPage;