import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return token ? <Navigate to="/" /> : children;
};

export default PublicRoute;
