import { useState } from "react";
import axios from "axios";

function AddProductPage() {

  const [name, setName] = useState("");
  const [category, setCategory] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [image, setImage] =
    useState("");

  const [uploading, setUploading] =
    useState(false);

  const [description, setDescription] =
    useState("");

  const [keywords, setKeywords] =
    useState("");

  const [countInStock, setCountInStock] =
    useState("");

  const uploadFileHandler = async (e) => {

    const file = e.target.files[0];

    const formData = new FormData();

    formData.append("image", file);

    setUploading(true);

    try {

      const { data } = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setImage(data.imageUrl);

      setUploading(false);

    } catch (error) {

      console.log(error);

      setUploading(false);

    }

  };

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      const userInfo = JSON.parse(
        localStorage.getItem("userInfo")
      );

      await axios.post(
        "http://localhost:5000/api/products",
        {
          name,
          category,
          price,
          image,
          description,
          countInStock,

          keywords: keywords
            .split(",")
            .map((k) => k.trim())
            .filter((k) => k !== ""),

          user: userInfo._id,
        }
      );

      alert(
        "Product Added Successfully 🔥"
      );

      window.location.href = "/admin";

    } catch (error) {

      console.log(error);

      console.log(error.response);

alert(
  error.response?.data?.message ||
  error.message
);
    }

  };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-10">

      <form
        onSubmit={submitHandler}
        className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-2xl"
      >

        <h1 className="text-5xl font-bold mb-8 text-center">
          Add Product 📦
        </h1>

        {/* Product Name */}

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="w-full border p-4 rounded-lg mb-4"
        />

        {/* Category */}

        <select
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-lg mb-4"
        >

          <option value="">
            Select Category
          </option>

          <option value="Mobiles">
            Mobiles
          </option>

          <option value="Laptops">
            Laptops
          </option>

          <option value="Shoes">
            Shoes
          </option>

          <option value="Accessories">
            Accessories
          </option>

          <option value="Gaming">
            Gaming
          </option>

          <option value="Cameras">
            Cameras
          </option>

        </select>

        {/* Price */}

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="w-full border p-4 rounded-lg mb-4"
        />

        {/* Image URL */}

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) =>
            setImage(e.target.value)
          }
          className="w-full border p-4 rounded-lg mb-4"
        />

        {/* Upload Image */}

        <input
          type="file"
          onChange={uploadFileHandler}
          className="mb-4"
        />

        {uploading && (
          <p className="mb-4">
            Uploading...
          </p>
        )}

        {/* Description */}

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-lg mb-4 h-32"
        />

        {/* Keywords */}

        <input
          type="text"
          placeholder="Keywords (comma separated)"
          value={keywords}
          onChange={(e) =>
            setKeywords(e.target.value)
          }
          className="w-full border p-4 rounded-lg mb-4"
        />

        <p className="text-gray-500 text-sm mb-4">
          Example:
          gaming phone, android,
          smartphone, high performance
        </p>

        {/* Stock */}

        <input
          type="number"
          placeholder="Stock Quantity"
          value={countInStock}
          onChange={(e) =>
            setCountInStock(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-lg mb-6"
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg text-xl font-semibold"
        >
          Add Product
        </button>

      </form>

    </div>

  );

}

export default AddProductPage;