import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/authentification/LoginPage";
import RegisterPage from "../pages/authentification/RegisterPage";
import ForgotPasswordPage from "../pages/authentification/ForgotPasswordPage";
import ResetPasswordPage from "../pages/authentification/ResetPasswordPage";
import { ErrorBoundary } from "../components/errors/ErrorBoundary";
import RouteLoader from "../components/loading/WaitingComponent";
import ProtectedRoute from "./ProtectedRoute";
import VerifyResetCodePage from "../pages/authentification/VerifyResetCodePage";
import UpdateProfilePage from "../pages/authentification/UpdateProfilePage";

const AppRoutes = () => {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route
            path="/login"
            element={
              <RouteLoader>
                <LoginPage />
              </RouteLoader>
            }
          />
          <Route
            path="/register"
            element={
              <RouteLoader>
                <RegisterPage />
              </RouteLoader>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <RouteLoader>
                <ForgotPasswordPage />
              </RouteLoader>
            }
          />
          <Route
            path="/reset-password/:token"
            element={
              <RouteLoader>
                <ResetPasswordPage />
              </RouteLoader>
            }
          />
          <Route
            path="/verification-code"
            element={
              <RouteLoader>
                <VerifyResetCodePage />
              </RouteLoader>
            }
          />
          <Route
            path="/edit-profile"
            element={
              <ProtectedRoute
                element={
                  <RouteLoader>
                    <UpdateProfilePage />
                  </RouteLoader>
                }
              />
            }
          />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
};

export default AppRoutes;
