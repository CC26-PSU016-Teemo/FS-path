import { Navigate } from "react-router-dom";

import { useAuth } from "./context/UseAuth";

function ProtectedRoute({ children }) {

  const {
    isLoggedIn,
    loading
  } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default ProtectedRoute;