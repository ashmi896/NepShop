import { Navigate } from "react-router-dom";

function AdminProtectedRoute({
  children,
}) {

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  if (
    !userInfo ||
    userInfo.role !==
      "superadmin"
  ) {
    return (
      <Navigate
        to="/login"
      />
    );
  }

  return children;
}

export default AdminProtectedRoute;