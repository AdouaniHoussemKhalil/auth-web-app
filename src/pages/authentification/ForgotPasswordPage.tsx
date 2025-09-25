import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Button from "../../components/buttons/Button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { ForgotPasswordCommand } from "../../api/models/ForgotPasswordCommand";
import { forgotPasswordAsync } from "../../features/auth/authSlice";
import ErrorList from "../../components/forms/FormErrors";
import { removeUserInPasswordReset } from "../../state/localStorageHelpers";

const ForgotPasswordPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading, error, isSuccess } = useSelector(
    (state: RootState) => state.auth
  );

  const { t } = useTranslation("auth");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  removeUserInPasswordReset();

  const goToResetPassword = () => {
    navigate(`/verification-code?email=${encodeURIComponent(email)}`);
  };

  const handleClick = async () => {
    const command: ForgotPasswordCommand = {
      email,
    };
    await dispatch(forgotPasswordAsync(command));
  };

  useEffect(() => {
    if (isSuccess) {
      goToResetPassword();
    }
  }, [isSuccess, dispatch, error]);

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-white bg-cover bg-center"
      style={{ backgroundImage: "url('/path/to/your/image.jpg')" }}
    >
      <div className="w-full max-w-md p-8 space-y-8 border rounded-lg shadow-lg bg-white bg-opacity-80">
        <h2 className="text-2xl font-bold text-center text-orange-600">
          {t("passwordReset.forgotPasswordTitle")}
        </h2>
        <p className="text-center text-gray-600">
          {t("passwordReset.forgotPasswordPrompt")}
        </p>
        <form className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              {t("passwordReset.emailLabel")}
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          {error && error.code && <ErrorList details={error.errorDetails} code={error.code} />}
          <Button
            isDisabled={!email}
            text={t("passwordReset.resetPasswordButton")}
            onClick={handleClick}
            isLoading={isLoading}
          />
        </form>
        <p className="text-sm text-center text-gray-600">
          {t("passwordReset.rememberPasswordText")}{" "}
          <a
            href="/login"
            className="font-medium text-orange-600 hover:text-orange-500"
          >
            {t("passwordReset.loginLinkText")}
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
