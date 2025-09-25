import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { getAuthentificatedUser, getLocalStorageItem, localStorageKeys } from "../state/localStorageHelpers";

const ProtectedRoute = ({ element }: { element: JSX.Element }) => {
  const navigate = useNavigate();
  const user = getAuthentificatedUser();
  const token = getLocalStorageItem(localStorageKeys.token);

  useEffect(() => {
    if (!user || !token) {
      navigate("/login");
    }
  }, [user, navigate]);

  return (user && token) ? element : null;
};

export default ProtectedRoute;

