import { AxiosResponse } from "axios";
import { RegisterCommand } from "../models/RegisterCommand";
import { RegisterResponse } from "../models/RegisterResponse";
import apiClient from "./apiClient";
import { LoginCommand } from "../models/LoginCommand";
import { LoginResponse } from "../models/LoginResponse";
import { VerifyResetCodeCommand } from "../models/VerifyResetCodeCommand";
import { ResetPasswordCommand } from "../models/ResetPasswordCommand";
import { UpdatePasswordCommand } from "../models/UpdatePasswordCommand";
import { ApiResponse, FieldError } from "../models/ApiResponse";
import { UpdateProfileResponse } from "../models/UpdateProfileResponse";
import { UpdateProfileCommand } from "../models/UpdateProfileCommand";
import { UpdatePasswordResponse } from "../models/UpdatePasswordResponse";
import { ForgotPasswordResponse } from "../models/ForgotPasswordResponse";
import { ForgotPasswordCommand } from "../models/ForgotPasswordCommand";
import { VerifyResetCodeResponse } from "../models/VerifyResetCodeResponse";
import { ResetPasswordResponse } from "../models/ResetPasswordResponse";

export const RegisterUserService = async (
  registerUserData: RegisterCommand
): Promise<ApiResponse<RegisterResponse>> => {
  try {
    const response = await apiClient.post<RegisterResponse>(
      "/register",
      registerUserData
    );
    return {
      data: response.data,
    };
  } catch (error: any) {
    console.error("Error registering user:", error.response?.data);

    let errorDetails: Array<FieldError> = [];
    let code = error.code || "Unknown error occurred";

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;

      if (errorData.details && Array.isArray(errorData.details)) {
        errorDetails = errorData.details.map(
          (detail: { field: string; message: string }) => ({
            field: detail.field,
            message: detail.message,
          })
        );
      }
    }

    return {
      error: { code, errorDetails },
    };
  }
};

export const LoginService = async (
  loginUserData: LoginCommand
): Promise<ApiResponse<LoginResponse>> => {
  try {
    const response: AxiosResponse<LoginResponse> = await apiClient.post(
      "/login",
      loginUserData
    );
    return {
      data: response.data,
    };
  } catch (error: any) {
    console.error("Error logging in:", error.response?.data || error.message);
    let errorDetails: Array<FieldError> = [];
    let code = error.code || "Unknown error occurred";

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;

      if (errorData.details && Array.isArray(errorData.details)) {
        errorDetails = errorData.details.map(
          (detail: { field: string; message: string }) => ({
            field: detail.field,
            message: detail.message,
          })
        );
      }
    }
    return {
      error: { code, errorDetails },
    };
  }
};

export const UpdateProfileService = async (
  updateProfileCommand: UpdateProfileCommand
): Promise<ApiResponse<UpdateProfileResponse>> => {
  try {
    const response = await apiClient.put(
      "/updateProfile",
      updateProfileCommand
    );

    return {
      data: response.data,
    };
  } catch (error: any) {
    let code = error.code || "Unknown error occurred";
    let errorDetails: Array<FieldError> = [];

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;
    }
    return {
      error: { code, errorDetails },
    };
  }
};

export const UpdatePasswordService = async (
  updatePasswordData: UpdatePasswordCommand
): Promise<ApiResponse<UpdatePasswordResponse>> => {
  try {
    const response = await apiClient.put("/updatePassword", updatePasswordData);
    return {
      data: response.data,
    };
  } catch (error: any) {
    let code = error.code || "Unknown error occurred";
    let errorDetails: Array<FieldError> = [];

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;
    }
    return {
      error: { code, errorDetails },
    };
  }
};

export const ForgotPasswordService = async (
  forgotPasswordCommand: ForgotPasswordCommand
): Promise<ApiResponse<ForgotPasswordResponse>> => {
  try {
    const response = await apiClient.post(
      "/forgotPassword",
      forgotPasswordCommand
    );
    return {
      data: response.data,
    };
  } catch (error: any) {
    let code = error.code || "Unknown error occurred";
    let errorDetails: Array<FieldError> = [];

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;
  
      if (errorData.details && Array.isArray(errorData.details)) {
        errorDetails = errorData.details.map(
          (detail: { field: string; message: string }) => ({
            field: detail.field,
            message: detail.message,
          })
        );
      }
    }
    return {
      error: { code, errorDetails },
    };
  }
};

export const VerifyResetCodeService = async (
  verifyResetCodeCommand: VerifyResetCodeCommand
): Promise<ApiResponse<VerifyResetCodeResponse>> => {
  try {
    const response = await apiClient.post(
      "/verifyResetCode",
      verifyResetCodeCommand
    );

    return {
      data: response.data,
    };
  } catch (error: any) {
    let code = error.code || "Unknown error occurred";
    let errorDetails: Array<FieldError> = [];

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;
    }
    return {
      error: { code, errorDetails },
    };
  }
};

export const ResetPasswordService = async (
  resetPasswordCommand: ResetPasswordCommand
): Promise<ApiResponse<ResetPasswordResponse>> => {
  try {
    const response = await apiClient.put(
      "/resetPassword",
      resetPasswordCommand
    );

    return{
      data: response.data
    };

  } catch (error: any) {
    let code = error.code || "Unknown error occurred";
    let errorDetails: Array<FieldError> = [];

    if (error.response && error.response.data && error.response.data.error) {
      const errorData = error.response.data.error;
      code = errorData.code || code;

      if (errorData.details && Array.isArray(errorData.details)) {
        errorDetails = errorData.details.map(
          (detail: { field: string; message: string }) => ({
            field: detail.field,
            message: detail.message,
          })
        );
      }
    }
    
    return {
      error: { code, errorDetails },
    };
  }
};
