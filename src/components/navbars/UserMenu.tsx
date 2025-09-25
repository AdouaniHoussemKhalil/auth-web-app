import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store/store";
import Avatar from "../avatars/Avatar";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";
import { UserDto } from "../../api/models/UserDto";
import { useTranslation } from "react-i18next";
import { getLocalStorageItem, localStorageKeys } from "../../state/localStorageHelpers";

const getUser = (): UserDto | null => {
  const user = getLocalStorageItem(localStorageKeys.user);
  if (user) {
    return user as UserDto;
  }
  return null;
};

const UserMenu = () => {

  const { t } = useTranslation("auth");

  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const user = getUser();

  if (!user) return <></>;

  const { _id, firstName, lastName } = user;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleProfileClick = () => {
    navigate(`/edit-profile?userId=${encodeURIComponent(_id)}`);
  };

  const handleLogoutClick = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="relative inline-block text-left">
      <div onClick={toggleMenu} className="flex items-center cursor-pointer">
        <Avatar firstName={firstName} lastName={lastName} />
        <span className="text-gray-800 font-medium">
          {firstName} {lastName}
        </span>
        <svg
          className="w-4 h-4 ml-2 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isOpen ? "M6 18L18 6M6 6l12 12" : "M19 9l-7 7-7-7"}
          />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20">
          <div className="py-1">
            <div
              onClick={handleProfileClick}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              {t('userMenu.updateProfile')}
            </div>
            <div
              onClick={handleLogoutClick}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              {t('userMenu.logout')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
