import React from "react";

interface PopupProps {
  title?: string | null;
  close: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
  width?: string;
  height?: string;
}

const Popup: React.FC<PopupProps> = ({
  children,
  width = "max-w-xl",
  height = "max-h-[90vh]",
  ...props
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
      <div
        className={`relative bg-white rounded-lg shadow-lg p-6 ${width} ${height} w-full overflow-y-auto flex flex-col justify-center items-center`}
      >
        <h2 className="absolute top-4 left-4 text-2xl font-bold text-gray-800">
          {props.title}
        </h2>

        <button
          onClick={() => props.close(false)}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <span>Close</span>
        </button>

        <div className="absolute top-16 left-0 w-full border-b border-gray-300" />

        <div className="flex flex-col items-center w-full mt-12">
          {" "}
          {children}
        </div>
      </div>
    </div>
  );
};

export default Popup;
