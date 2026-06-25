import { useState } from "react";
import axios from "axios";

function BecomeSellerPage() {
  const [shopName, setShopName] = useState("");
  const [shopCategory, setShopCategory] = useState("");

  const submitHandler = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem("userInfo")
      );

      await axios.put(
        `http://localhost:5000/api/users/${userInfo._id}/seller-request`,
        {
          shopName,
          shopCategory,
        }
      );

      alert(
        "Seller request submitted successfully 🎉"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to submit request ❌"
      );

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-4xl font-bold mb-8">
          Become a Seller 🏪
        </h1>

        <input
          type="text"
          placeholder="Shop Name"
          value={shopName}
          onChange={(e) =>
            setShopName(e.target.value)
          }
          className="w-full border p-3 rounded mb-4"
        />

        <select
          value={shopCategory}
          onChange={(e) =>
            setShopCategory(e.target.value)
          }
          className="w-full border p-3 rounded mb-4"
        >
          <option value="">
            Select Category
          </option>

          <option value="Clothes">
            Clothes
          </option>

          <option value="Gadgets">
            Gadgets
          </option>

          <option value="Shoes">
            Shoes
          </option>

          <option value="Beauty">
            Beauty
          </option>
<option value="Others">
  Others
</option>
        </select>

        <button
          onClick={submitHandler}
          className="w-full bg-orange-500 text-white py-3 rounded-lg"
        >
          Submit Request
        </button>

      </div>

    </div>
  );
}

export default BecomeSellerPage;