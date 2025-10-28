import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { apiService } from "../../services/api";

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        console.log(
          "Token from localStorage:",
          token ? token.substring(0, 20) + "..." : "missing"
        );

        if (!token) {
          console.log("No token found, redirecting to login");
          setIsAuthenticated(false);
          setIsLoading(false);
          return;
        }

        console.log("Sending verification request to /admin/verify");
        const response = await apiService.verifyToken();
        console.log("Verification response:", response.data);

        if (response.data.auth === true) {
          console.log("Authentication successful, user:", response.data.user);
          setIsAuthenticated(true);
        } else {
          console.log("Authentication failed:", response.data);
          setIsAuthenticated(false);
          localStorage.removeItem("token");
        }
      } catch (error) {
        console.error("Auth verification error:", error.message);
        console.error("Full error:", error);
        setIsAuthenticated(false);
        localStorage.removeItem("token");
      } finally {
        setIsLoading(false);
      }
    };

    verifyAuth();
  }, []);
  //   useEffect(() => {
  //     const verifyAuth = async () => {
  //       try {
  //         const token = localStorage.getItem("token");
  //         if (!token) {
  //           setIsAuthenticated(false);
  //           setIsLoading(false);
  //           return;
  //         }

  //         const response = await apiService.verifyToken();
  //         setIsAuthenticated(response.data.auth === true);
  //       } catch (error) {
  //         console.error("Auth verification error:", error);
  //         setIsAuthenticated(false);
  //         localStorage.removeItem("token");
  //       } finally {
  //         setIsLoading(false);
  //       }
  //     };

  //     verifyAuth();
  //   }, []);

  if (isLoading) {
    return <div className="loading-spinner">Проверка авторизации...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
