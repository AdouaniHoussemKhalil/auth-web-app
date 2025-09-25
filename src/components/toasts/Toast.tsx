import React, { useEffect, useState } from "react";

export interface ToastProps {
  message: string;
  intent: "success" | "error" | "info" | "warning";
}

const Toast: React.FC<ToastProps> = ({ message, intent }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  const bgColor =
    intent === "success"
      ? "bg-green-500"
      : intent === "error"
      ? "bg-red-500"
      : intent === "info"
      ? "bg-blue-500"
      : intent === "warning"
      ? "bg-yellow-500"
      : "bg-gray-500";

  return (
    <div
      className={`fixed bottom-5 right-5 p-4 rounded shadow-lg text-white ${bgColor}`}
    >
      {message}
    </div>
  );
};

export default Toast;
