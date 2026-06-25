import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
function KhaltiPaymentPage() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
const orderData = JSON.parse(
    localStorage.getItem("pendingOrder")
  );
 const handlePayment = async () => {
    console.log("Mobile:", mobile);
console.log("Length:", mobile.length);
if (!/^[0-9]{10}$/.test(mobile)) {
  alert("Enter valid Khalti number");
  return;
}

  if (pin.length !== 4) {
    alert("PIN must be 4 digits");
    return;
  }
  try {

    await axios.post(
      "http://localhost:5000/api/orders",
      orderData
    );

    localStorage.removeItem("cart");

    localStorage.removeItem("pendingOrder");

    alert("Payment Successful 🎉");

    navigate("/payment-success");

  } catch (error) {

    console.log(error);

    alert("Order Save Failed ❌");

  }

};

  return (
    <div className="min-h-screen bg-black/50 flex justify-center items-center">

      <div className="bg-white w-[900px] rounded-lg shadow-2xl relative">

        {/* Test Mode */}
        <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 text-sm font-bold">
          TEST MODE
        </div>

        {/* Close */}
        <button
          className="absolute top-4 right-5 text-3xl font-bold"
          onClick={() => navigate("/checkout")}
        >
          ×
        </button>

        <div className="p-10">

          {/* Header */}
          <div className="flex justify-center items-center gap-3 mb-10">

            <span className="text-purple-700 text-2xl">
              💳
            </span>

            <h2 className="text-2xl font-bold text-purple-700">
              KHALTI WALLET
            </h2>

          </div>

          {/* Logo */}
          <div className="flex justify-center mb-10">

            <img
              src="https://seeklogo.com/images/K/khalti-logo-F0B049E67E-seeklogo.com.png"
              alt="Khalti"
              className="h-20"
            />

          </div>

          {/* Mobile */}
          <div className="max-w-xl mx-auto">

            <label className="font-semibold block mb-2">
              Khalti Mobile Number
            </label>

          <input
  type="text"
  placeholder="9800000001"
  value={mobile}
  onChange={(e) => {
    console.log("Typing:", e.target.value);
    setMobile(e.target.value);
  }}
  className="w-full border border-gray-300 rounded p-4 mb-6"
/>

            {/* PIN */}

            <label className="font-semibold block mb-2">
              Khalti PIN
            </label>

           <input
  type="password"
  placeholder="Enter Khalti PIN"
  value={pin}
  onChange={(e) =>
    setPin(e.target.value)
  }
  className="w-full border border-gray-300 rounded p-4 mb-6"
/>

            {/* Pay Button */}

            <div className="flex justify-center">

              <button
                onClick={handlePayment}
                className="bg-purple-700 hover:bg-purple-800 text-white px-12 py-3 rounded text-lg font-bold"
              >
               Pay Rs. {orderData?.totalPrice || 0}/-
              </button>

            </div>

            {/* Footer */}

            <div className="text-center mt-8">

              <p className="text-gray-600">
                Forgot your Khalti PIN?
              </p>

              <p className="text-purple-700 mt-3 cursor-pointer">
                SET KHALTI PIN
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default KhaltiPaymentPage;