import React, { ChangeEvent, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Background from "../../components/Background";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { LoginCommand } from "../../api/models/LoginCommand";
import { loginAsync } from "../../features/auth/authSlice";
import Button from "../../components/buttons/Button";
import ErrorList from "../../components/forms/FormErrors";
import { useNavigate } from "react-router-dom";
const LoginPage: React.FC = () => {
  const { t } = useTranslation("auth");

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [fromData, setFormData] = useState({
    email: "",
    password: "",
  });

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const { email, password } = fromData;

  const isButtonDisabled = !email || !password;

  const onSubmit = async (e: any) => {
    e.preventDefault();

    const data: LoginCommand = {
      email,
      password,
    };

    await dispatch(loginAsync(data));
  };

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [[user, error, dispatch, navigate]]);

  return (
    <Background image="">
      <div className="w-full max-w-md p-8 space-y-8 border rounded-lg shadow-lg bg-white bg-opacity-80">
        <h2 className="text-2xl font-bold text-center text-orange-600">
          {t("login.title")}
        </h2>
        <form className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              {t("login.emailLabel")}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              onChange={onChange}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              {t("login.passwordLabel")}
            </label>
            <input
              type="password"
              id="password"
              name="password"
              onChange={onChange}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div className="text-right">
            <a
              href="/forgot-password"
              className="text-sm text-orange-600 hover:text-orange-500"
            >
              {t("login.forgotPasswordLink")}
            </a>
          </div>
          <Button
            onClick={onSubmit}
            isLoading={isLoading}
            isDisabled={isButtonDisabled}
            text={t("login.button")}
          />
        </form>
        {error && <ErrorList details={error.errorDetails} code={error.code} />}
        <p className="text-sm text-center text-gray-600">
          {t("login.noAccountText")}{" "}
          <a
            href="/register"
            className="font-medium text-orange-600 hover:text-orange-500"
          >
            {t("login.registerLinkText")}
          </a>
        </p>
      </div>
    </Background>
  );
};

export default LoginPage;
