function SellerRevenuePage() {

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        Revenue Dashboard 💰
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-green-500 text-white p-8 rounded-2xl">
          <h2 className="text-2xl font-bold">
            Total Revenue
          </h2>

          <p className="text-4xl mt-4">
            Rs. 0
          </p>
        </div>

        <div className="bg-blue-500 text-white p-8 rounded-2xl">
          <h2 className="text-2xl font-bold">
            Total Orders
          </h2>

          <p className="text-4xl mt-4">
            0
          </p>
        </div>

        <div className="bg-purple-500 text-white p-8 rounded-2xl">
          <h2 className="text-2xl font-bold">
            Products Sold
          </h2>

          <p className="text-4xl mt-4">
            0
          </p>
        </div>

      </div>

    </div>

  );

}

export default SellerRevenuePage;