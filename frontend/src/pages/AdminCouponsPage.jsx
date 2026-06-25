import { useEffect, useState } from "react";
import axios from "axios";

function AdminCouponsPage() {

  const [coupons, setCoupons] =
    useState([]);

  const [code, setCode] =
    useState("");

  const [
    discountPercentage,
    setDiscountPercentage,
  ] = useState("");

  const [expiryDate, setExpiryDate] =
    useState("");

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {

    try {

      const { data } =
        await axios.get(
          "http://localhost:5000/api/coupons"
        );

      setCoupons(data);

    } catch (error) {

      console.log(error);

    }

  };

  const createCouponHandler =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(
          "http://localhost:5000/api/coupons",
          {
            code,
            discountPercentage,
            expiryDate,
          }
        );

        alert(
          "Coupon Created Successfully 🎉"
        );

        setCode("");
        setDiscountPercentage("");
        setExpiryDate("");

        fetchCoupons();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Coupon Management 🎟️
      </h1>

      {/* Create Coupon */}

      <form
        onSubmit={createCouponHandler}
        className="bg-white p-8 rounded-2xl shadow-lg mb-10"
      >

        <h2 className="text-2xl font-bold mb-6">
          Create Coupon
        </h2>

        <input
          type="text"
          placeholder="Coupon Code"
          value={code}
          onChange={(e) =>
            setCode(e.target.value)
          }
          className="w-full border p-4 rounded-lg mb-4"
        />

        <input
          type="number"
          placeholder="Discount %"
          value={discountPercentage}
          onChange={(e) =>
            setDiscountPercentage(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-lg mb-4"
        />

        <input
          type="date"
          value={expiryDate}
          onChange={(e) =>
            setExpiryDate(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-lg mb-6"
        />

        <button
          type="submit"
          className="bg-orange-500 text-white px-6 py-3 rounded-lg"
        >
          Create Coupon
        </button>

      </form>

      {/* Coupons Table */}

      <div className="bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6">
          All Coupons
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-3">
                Code
              </th>

              <th className="p-3">
                Discount
              </th>

              <th className="p-3">
                Expiry
              </th>

              <th className="p-3">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {coupons.map(
              (coupon) => (

                <tr
                  key={coupon._id}
                  className="border-b"
                >

                  <td className="p-3 font-bold">
                    {coupon.code}
                  </td>

                  <td className="p-3">
                    {
                      coupon.discountPercentage
                    }
                    %
                  </td>

                  <td className="p-3">
                    {new Date(
                      coupon.expiryDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-3">

                    {coupon.isActive
                      ? "✅ Active"
                      : "❌ Inactive"}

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

export default AdminCouponsPage;