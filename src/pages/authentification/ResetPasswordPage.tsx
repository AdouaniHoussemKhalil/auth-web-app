import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { reset, resetPasswordAsync } from "../../features/auth/authSlice";
import { useSelector } from "react-redux";
import Button from "../../components/buttons/Button";
import { ResetPasswordCommand } from "../../api/models/ResetPasswordCommand";
import { useLocation, useNavigate } from "react-router-dom";
import ErrorList from "../../components/forms/FormErrors";
import { removeUserInPasswordReset } from "../../state/localStorageHelpers";
import { useToastContext } from "../../state/ToastContext";

const ResetPasswordPage: React.FC = () => {
  const { t } = useTranslation("auth");
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, isSuccess, error } = useSelector((state: RootState) => state.auth);

  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const userId = queryParams.get("order");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const {toast} = useToastContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const command: ResetPasswordCommand = {
      userId: userId ?? "",
      password,
    };

    await dispatch(resetPasswordAsync(command));
  }

  useEffect(() => {
    if(isSuccess){
      toast({
        intent: "success",
        message: "ok..."
      });
      removeUserInPasswordReset();
      navigate('/login');
    }
  
  }, [isSuccess, error, dispatch])

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-white bg-cover bg-center"
      style={{ backgroundImage: "url('/path/to/your/image.jpg')" }}
    >
      <div className="w-full max-w-md p-8 space-y-8 border rounded-lg shadow-lg bg-white bg-opacity-80">
        <h2 className="text-2xl font-bold text-center text-orange-600">
          {t("passwordReset.resetPasswordTitle")}
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              {t("passwordReset.newPasswordLabel")}
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500"
              required
            />
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700"
            >
              {t("passwordReset.confirmPasswordLabel")}
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500"
              required
            />
          </div>
          {
            error && (
              <ErrorList code={error.code} details={error.errorDetails} />
            )
          }
          <Button
            onClick={handleSubmit}
            isLoading={isLoading}
            text={t("passwordReset.validateButton")}
            isDisabled={!password || confirmPassword !== password}
          />
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
