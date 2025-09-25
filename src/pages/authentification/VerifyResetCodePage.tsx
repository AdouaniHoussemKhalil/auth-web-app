import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { VerifyResetCodeCommand } from "../../api/models/VerifyResetCodeCommand";
import { useLocation } from "react-router-dom";
import { verifyResetCodeAsync } from "../../features/auth/authSlice";
import { useSelector } from "react-redux";
import Button from "../../components/buttons/Button";
import { getLocalStorageItem, getLocalStorageName, localStorageKeys } from "../../state/localStorageHelpers";
import ErrorList from "../../components/forms/FormErrors";

const VerifyResetCodePage: React.FC = () => {
  const { t } = useTranslation("auth");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const email = queryParams.get("email");
  const [isDisabled, setIsDisabled] = useState(true);
  const resetLink = getLocalStorageItem(localStorageKeys.resetLink);
  const userId = getLocalStorageItem(localStorageKeys.userInPasswordResetId);
  useEffect(() => {
    setIsDisabled(code.some((digit) => digit.trim() === ""));
  }, [code]);

  const { isLoading, error } = useSelector((state: RootState) => state.auth);
  const handleChange = (value: string, index: number) => {
    if (!isNaN(Number(value)) && value.length <= 1) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleBackspace = (index: number) => {
    if (index > 0 && code[index] === "") {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const verificationCode = code.join("");
    const command: VerifyResetCodeCommand = {
      email: email ?? "",
      resetCode: verificationCode,
    };
    await dispatch(verifyResetCodeAsync(command));
  };

  useEffect(() => {
      if(userId && resetLink){
        const url = new URL(resetLink);
        url.searchParams.set('userId', encodeURIComponent(userId));    
        window.location.href = url.toString();        
      }
  }, [resetLink, userId])

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-white bg-cover bg-center"
      style={{ backgroundImage: "url('/path/to/your/image.jpg')" }}
    >
      <div className="w-full max-w-md p-8 space-y-8 border rounded-lg shadow-lg bg-white bg-opacity-80">
        <h2 className="text-2xl font-bold text-center text-orange-600">
          {t("passwordReset.resetPasswordTitle")}
        </h2>
        <p className="text-center text-gray-600">
          {t("passwordReset.confirmationCodePrompt")}
        </p>
        <form className="space-y-6">
          <div className="flex justify-center space-x-2">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) =>
                  e.key === "Backspace" && handleBackspace(index)
                }
                ref={(el) => (inputRefs.current[index] = el)}
                className="w-12 h-12 text-center text-2xl border border-gray-300 rounded-md focus:ring-orange-500 focus:border-orange-500"
              />
            ))}
          </div>
          {error && (
            <ErrorList details={error.errorDetails} code={error.code}/>
          )}

          <Button
            onClick={handleSubmit}
            isLoading={isLoading}
            text={t("passwordReset.validateCodeButton")}
            isDisabled={isDisabled}
          />
        </form>
      </div>
    </div>
  );
};

export default VerifyResetCodePage;
