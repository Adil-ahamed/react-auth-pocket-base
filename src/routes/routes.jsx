import { createBrowserRouter, Navigate } from "react-router-dom";

// Dashboard parent
import DashboardLayout from "../layout/DashboardLayout";

// Dashboard  children route
import Dashboard from "../pages/dashboard";

// authentication parent
import AuthLayout from "../pages/auth/components/AuthLayout";

// authentication children
import Login from "../pages/auth/login";
import Registration from "../pages/auth/registration";

// Route protection by check token inside localstorage
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("pb_token");
  return isAuthenticated ? children : <Navigate to="/auth/login" replace />;
};

export const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [
      {
        path: "/",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/auth/login", element: <Login /> },
      { path: "/auth/registration", element: <Registration /> },
    ],
  },
]);
