import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import Toast, { ToastProps } from "../components/toasts/Toast";

interface ToastContextState {
  toast: (props: ToastProps) => void;
}

export const ToastContext = createContext<ToastContextState | undefined>(
  undefined
);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [toastState, toast] = useState<ToastProps | undefined>();
  const removeToast = useCallback(() => {
    toast(undefined);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {toastState && <Toast {...toastState} />}
      {children}
    </ToastContext.Provider>
  );
};

export default ToastProvider;

export const useToastContext = (): ToastContextState => {
    const context = useContext(ToastContext);
    if (!context) {
      throw new Error(
        "useToastContext must be used within a ToastProvider"
      );
    }
    return context;
  };
