import ButtonSpinner from "../spinners/ButtonSpinner";

interface ButtonProps {
  text: string;
  color?: string | undefined;
  textColor?: string | undefined;
  hoverColor?: string | undefined;
  focusColor?: string | undefined;
  isDisabled: boolean;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  isLoading: boolean;
}

const Button: React.FC<ButtonProps> = ({ ...props }) => {
  return (
    <button
      type="submit"
      disabled={props.isDisabled || props.isLoading}
      onClick={props.onClick}
      className={`${buttonStyles(
        props.isDisabled || props.isLoading,
        props.color,
        props.textColor,
        props.hoverColor,
        props.focusColor
      )} flex items-center justify-center space-x-2`}
    >
      <span>{props.text}</span>
      {props.isLoading && <ButtonSpinner />}
    </button>
  );
};

export default Button;

const buttonStyles = (
  isDisabled: boolean,
  color: string = "bg-orange-600",
  textColor: string = "text-white",
  hoverColor: string = "hover:bg-orange-700",
  focusColor: string = "focus:ring-orange-500"
) => {
  return `
    w-full px-4 py-2 rounded-md 
    focus:outline-none focus:ring-2 ${focusColor} focus:ring-offset-2 
    ${
      isDisabled
        ? "bg-gray-400 cursor-not-allowed"
        : `${color} ${hoverColor} ${textColor}`
    }
  `;
};
