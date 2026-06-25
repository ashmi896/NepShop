import { useEffect, useState } from "react";
import axios from "axios";

function AdminUsersPage() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const { data } = await axios.get(
      "http://localhost:5000/api/users"
    );

    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUserHandler = async (id) => {
    if (
      window.confirm(
        "Delete this user?"
      )
    ) {
      await axios.delete(
        `http://localhost:5000/api/users/${id}`
      );

      fetchUsers();
    }
  };

  const makeAdminHandler = async (
    id
  ) => {
    await axios.put(
      `http://localhost:5000/api/users/${id}/admin`
    );

    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        User Management 👥
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <table className="w-full">

          <thead>

            <tr className="bg-gray-100">

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Role
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr
                key={user._id}
                className="border-b"
              >

                <td className="p-4">
                  {user.name}
                </td>

                <td className="p-4">
                  {user.email}
                </td>

                <td className="p-4">

                  {user.isAdmin
                    ? "Admin"
                    : "User"}

                </td>

                <td className="p-4 space-x-3">

                  {!user.isAdmin && (
                    <button
                      onClick={() =>
                        makeAdminHandler(
                          user._id
                        )
                      }
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                      Make Admin
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteUserHandler(
                        user._id
                      )
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminUsersPage;