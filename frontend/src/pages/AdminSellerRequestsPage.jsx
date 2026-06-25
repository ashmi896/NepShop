import { useEffect, useState } from "react";
import axios from "axios";

function AdminSellerRequestsPage() {

  const [users, setUsers] =
    useState([]);

  const fetchUsers =
    async () => {

      const { data } =
        await axios.get(
          "http://localhost:5000/api/users"
        );

      setUsers(data);

    };

  useEffect(() => {

    fetchUsers();

  }, []);

  const approveSeller =
    async (id) => {

      try {

        await axios.put(
          `http://localhost:5000/api/users/${id}/approve-seller`
        );

        alert(
          "Seller Approved 🎉"
        );

        fetchUsers();

      } catch (error) {

        console.log(error);

      }

    };

  return (
    <div className="p-10">

      <h1 className="text-5xl font-bold mb-10">
        Seller Requests 🏪
      </h1>

      <div className="bg-white rounded-xl p-8 shadow">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4">
                Shop
              </th>

              <th className="p-4">
                Category
              </th>

              <th className="p-4">
                Status
              </th>

              <th className="p-4">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {users
              .filter(
                (u) =>
                  u.role ===
                  "seller"
              )
              .map((user) => (

                <tr
                  key={user._id}
                  className="border-b"
                >

                  <td className="p-4">
                    {user.shopName}
                  </td>

                  <td className="p-4">
                    {
                      user.shopCategory
                    }
                  </td>

                  <td className="p-4">

                    {user.isApproved
                      ? "Approved"
                      : "Pending"}

                  </td>

                  <td className="p-4">

                    {!user.isApproved && (

                      <button
                        onClick={() =>
                          approveSeller(
                            user._id
                          )
                        }
                        className="bg-green-500 text-white px-4 py-2 rounded"
                      >
                        Approve
                      </button>

                    )}

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminSellerRequestsPage;