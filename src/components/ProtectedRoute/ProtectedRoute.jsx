import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { apiService } from "../../services/api";

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const response = await apiService.verifyToken();

        if (response.data.auth === true) {
          setIsAuthenticated(true);
        } else {
          console.log("Authentication failed:", response.data);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Auth verification error:", error.message);
        console.error("Full error:", error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    verifyAuth();
  }, []);

  if (isLoading) {
    return <div className="loading-spinner">Проверка авторизации...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
