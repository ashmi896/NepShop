import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import WishlistPage from "./pages/WishlistPage";
import CheckoutPage from "./pages/CheckoutPage";
import KhaltiPaymentPage from "./pages/KhaltiPaymentPage";
import PaymentSuccess from "./pages/PaymentSuccess";
import MyOrdersPage from "./pages/MyOrdersPage";
import MyOrderDetailsPage from "./pages/MyOrderDetailsPage";

import AdminDashboard from "./pages/AdminDashboard";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminOrderDetailsPage from "./pages/AdminOrderDetailsPage";
import AdminSellerRequestsPage from "./pages/AdminSellerRequestsPage";
import AddProductPage from "./pages/AddProductPage";
import EditProductPage from "./pages/EditProductPage";

import BecomeSellerPage from "./pages/BecomeSellerPage";
import SellerDashboard from "./pages/SellerDashboard";
import SellerRevenuePage from "./pages/SellerRevenuePage";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import SellerProductsPage from "./pages/SellerProductsPage";
import SellerOrdersPage from "./pages/SellerOrdersPage";
import AdminCouponsPage from "./pages/AdminCouponsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/product/:id"
          element={<ProductPage />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

        <Route
          path="/wishlist"
          element={<WishlistPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/checkout"
          element={<CheckoutPage />}
        />

        <Route
          path="/khalti-payment"
          element={<KhaltiPaymentPage />}
        />

        <Route
          path="/payment-success"
          element={<PaymentSuccess />}
        />

        <Route
          path="/my-orders"
          element={<MyOrdersPage />}
        />

        <Route
          path="/my-orders/:id"
          element={<MyOrderDetailsPage />}
        />

        <Route
          path="/become-seller"
          element={<BecomeSellerPage />}
        />

        {/* SELLER ROUTES */}

        <Route
          path="/seller"
          element={<SellerDashboard />}
        />
<Route
  path="/seller/products"
  element={<SellerProductsPage />}
/>
<Route
  path="/seller/orders"
  element={<SellerOrdersPage />}
/>
<Route
  path="/seller/revenue"
  element={<SellerRevenuePage />}
/>
        <Route
          path="/seller/add-product"
          element={<AddProductPage />}
        />

        {/* ADMIN ROUTES */}

        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/add-product"
          element={
            <AdminProtectedRoute>
              <AddProductPage />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/product/:id/edit"
          element={
            <AdminProtectedRoute>
              <EditProductPage />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminProtectedRoute>
              <AdminOrdersPage />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/orders/:id"
          element={
            <AdminProtectedRoute>
              <AdminOrderDetailsPage />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminProtectedRoute>
              <AdminUsersPage />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/seller-requests"
          element={
            <AdminProtectedRoute>
              <AdminSellerRequestsPage />
            </AdminProtectedRoute>
          }
        />
<Route
  path="/admin/coupons"
  element={
    <AdminProtectedRoute>
      <AdminCouponsPage />
    </AdminProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;