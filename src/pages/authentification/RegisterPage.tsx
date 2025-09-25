import { ChangeEvent, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { RegisterCommand } from "../../api/models/RegisterCommand";
import { registerAsync } from "../../features/auth/authSlice";
import Button from "../../components/buttons/Button";
import ErrorList from "../../components/forms/FormErrors";
import { useNavigate } from "react-router-dom";
import Background from "../../components/Background";

const RegisterPage: React.FC = () => {
  const { t } = useTranslation("auth");

  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();
  const { user, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const { firstName, lastName, email, password, confirmPassword } = formData;

  const isButtonDisabled =
    !firstName || !lastName || !email || !password || !confirmPassword || password !== confirmPassword;

  const onSubmit = async (e: any) => {
    e.preventDefault();

    const data: RegisterCommand = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
      role: "user",
    };

    await dispatch(registerAsync(data));
  };
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, error, dispatch, navigate]);

  return (
    <Background>
      <div className="w-full max-w-md p-8 space-y-8 border rounded-lg shadow-lg bg-white bg-opacity-80">
        <h2 className="text-2xl font-bold text-center text-orange-600">
          {t("register.title")}
        </h2>
        <p className="text-center text-gray-600">{t("register.description")}</p>
        <form className="space-y-6">
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-gray-700"
            >
              {t("register.firstNameLabel")}
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={firstName}
              onChange={(e) => onChange(e)}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-gray-700"
            >
              {t("register.lastNameLabel")}
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={lastName}
              onChange={onChange}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              {t("register.emailLabel")}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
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
              {t("register.passwordLabel")}
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={onChange}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700"
            >
              {t("register.confirmPasswordLabel")}
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              onChange={onChange}
              required
              className="block w-full p-3 border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          {error && (
            <ErrorList details={error.errorDetails} code={error.code} />
          )}
          <Button
            text={t("register.button")}
            isDisabled={isButtonDisabled}
            isLoading={isLoading}
            onClick={onSubmit}
          />
        </form>
        <p className="text-sm text-center text-gray-600">
          {t("register.alreadyHaveAccount")}{" "}
          <a
            href="/login"
            className="font-medium text-orange-600 hover:text-orange-500"
          >
            {t("register.loginLinkText")}
          </a>
        </p>
      </div>
    </Background>
  );
};

export default RegisterPage;
