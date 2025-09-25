import { useTranslation } from "react-i18next";
import { FieldError } from "../../api/models/ApiResponse";

interface FormProps {
  errorDetails: Array<FieldError>;
}

const Form: React.FC<FormProps> = ({ errorDetails }) => {
  const { t } = useTranslation("auth");
  return <></>;
};

export default Form;
