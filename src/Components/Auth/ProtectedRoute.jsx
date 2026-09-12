import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { current_login_user } from "../Services/User/userService";

const ProtectedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await current_login_user();
        console.log("AUTH RESPONSE:", response);
        setAuthenticated(true);
      } catch (error) {
        console.log("TOKEN INVALID / EXPIRED", error);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking...
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
