import React from "react";
import { FieldError } from "../../api/models/ApiResponse";
import { useTranslation } from "react-i18next";

interface ErrorListProps {
  details: FieldError[];
  code?: string | null;
}

const ErrorList: React.FC<ErrorListProps> = ({ details, code }) => {
  const { t } = useTranslation("auth");

  const formatErrorIdentifier = (code: string): string => {
    const isCamelCase = /^[a-z][a-zA-Z0-9]*$/.test(code);

    if(isCamelCase) return code;

    return code
      .split(" ")
      .map((word, index) =>
        index === 0
          ? word.toLowerCase()
          : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
      .join("");
  };

  if(code && code !== 'Validation_Error')
    return <ErrorItem field="" message={t(`formErrors.${code}`)}/>;

  if (details.length === 0)
    return <ErrorItem field="" message={t('formErrors.unknownError')} />;

  return (
    <>
      {details.map((detail, index) => (
        <ErrorItem
          key={index}
          field={t(`formErrors.fields.${detail.field}`)}
          message={t(`formErrors.${detail.field}.${formatErrorIdentifier(detail.message)}`)}
        />
      ))}
    </>
  );
};

interface ErrorItemProps {
  field: string;
  message: string;
}

const ErrorItem: React.FC<ErrorItemProps> = ({ field, message }) => (
  <div
    className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-2"
    role="alert"
  >
    <strong className="font-bold">{field}:</strong>
    <span className="block sm:inline ml-1">{message}</span>
  </div>
);

export default ErrorList;
