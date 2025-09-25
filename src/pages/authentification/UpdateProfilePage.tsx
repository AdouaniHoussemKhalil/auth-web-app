import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Button from "../../components/buttons/Button";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { UpdateProfileCommand } from "../../api/models/UpdateProfileCommand";
import {
  updatePasswordAsync,
  updateProfileAsync,
} from "../../features/auth/authSlice";
import { UpdatePasswordCommand } from "../../api/models/UpdatePasswordCommand";
import { useToastContext } from "../../state/ToastContext";
import { getAuthentificatedUser } from "../../state/localStorageHelpers";


const UpdateProfilePage: React.FC = () => {
  const user = getAuthentificatedUser();
  const [firstName, setFirstName] = useState(user.firstName ?? "");
  const [lastName, setLastName] = useState(user.lastName ?? "");
  const [oldPassword, setOldPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");

  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation("auth");
  const { isSuccess, isLoading, isUserUpdated } = useSelector(
    (state: RootState) => state.auth
  );

  const { toast } = useToastContext();

  const isButtonDisabled =
    activeTab === "profile"
      ? (firstName === user.firstName && lastName === user.lastName) ||
        !firstName ||
        !lastName
      : !oldPassword || !password || password !== confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "profile") {
      const command: UpdateProfileCommand = {
        userId: user._id,
        newFirstName: firstName,
        newLastName: lastName,
      };
      await dispatch(updateProfileAsync(command));
    } else if (activeTab === "password") {
      const command: UpdatePasswordCommand = {
        currentPassword: oldPassword,
        password,
        userId: user._id,
      };
      await dispatch(updatePasswordAsync(command));
    }
  };

  useEffect(() => {
    if (isUserUpdated) {
      if (isSuccess) {
        toast({
          intent: "success",
          message: t("updateProfile.toastSuccessMessage"),
        });
      } else {
        toast({
          intent: "error",
          message: t("updateProfile.toastErrorMessage"),
        });
      }
    }
  }, [isSuccess, isUserUpdated, dispatch]);

  return (
    <div className="bg-white rounded-lg p-6 w-full max-w-md">
      <div className="flex border-b border-gray-200 mb-4">
        <button
          className={`w-1/2 py-2 text-center ${
            activeTab === "profile"
              ? "border-b-2 border-orange-500 font-medium"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("profile")}
        >
          {t("updateProfile.tabProfile")}
        </button>
        <button
          className={`w-1/2 py-2 text-center ${
            activeTab === "password"
              ? "border-b-2 border-orange-500 font-medium"
              : "text-gray-500"
          }`}
          onClick={() => setActiveTab("password")}
        >
          {t("updateProfile.tabPassword")}
        </button>
      </div>

      {activeTab === "profile" && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              {t("updateProfile.firstNameLabel")}
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value.toUpperCase())}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              {t("updateProfile.lastNameLabel")}
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value.toUpperCase())}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <Button
            text={t("updateProfile.submitButton")}
            isDisabled={isButtonDisabled}
            isLoading={isLoading}
            onClick={handleSubmit}
          />
        </form>
      )}

      {activeTab === "password" && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder={t("updateProfile.oldPasswordLabel")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("updateProfile.newPasswordLabel")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t("updateProfile.confirmPasswordLabel")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <Button
            text={t("updateProfile.submitButton")}
            isDisabled={isButtonDisabled}
            isLoading={isLoading}
            onClick={handleSubmit}
          />
        </form>
      )}
    </div>
  );
};

export default UpdateProfilePage;
