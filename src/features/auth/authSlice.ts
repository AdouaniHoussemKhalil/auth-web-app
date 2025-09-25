import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserDto } from "../../api/models/UserDto";
import {
  ForgotPasswordService,
  LoginService,
  RegisterUserService,
  ResetPasswordService,
  UpdatePasswordService,
  UpdateProfileService,
  VerifyResetCodeService,
} from "../../api/services/authServices";
import { RegisterCommand } from "../../api/models/RegisterCommand";
import { LoginCommand } from "../../api/models/LoginCommand";
import { VerifyResetCodeCommand } from "../../api/models/VerifyResetCodeCommand";
import { ResetPasswordCommand } from "../../api/models/ResetPasswordCommand";
import { RegisterResponse } from "../../api/models/RegisterResponse";
import { LoginResponse } from "../../api/models/LoginResponse";
import { ApiError } from "../../api/models/ApiResponse";
import { UpdateProfileResponse } from "../../api/models/UpdateProfileResponse";
import { UpdateProfileCommand } from "../../api/models/UpdateProfileCommand";
import { UpdatePasswordResponse } from "../../api/models/UpdatePasswordResponse";
import { UpdatePasswordCommand } from "../../api/models/UpdatePasswordCommand";
import { ForgotPasswordResponse } from "../../api/models/ForgotPasswordResponse";
import { ForgotPasswordCommand } from "../../api/models/ForgotPasswordCommand";
import { VerifyResetCodeResponse } from "../../api/models/VerifyResetCodeResponse";
import { ResetPasswordResponse } from "../../api/models/ResetPasswordResponse";
import { localStorageKeys, setLocalStorageItem } from "../../state/localStorageHelpers";

interface AuthState {
  user: UserDto | null;
  isLoading: boolean;
  message: string | null;
  isSuccess: boolean;
  error: ApiError | undefined;
  isUserUpdated: boolean;
}

const initialState: AuthState = {
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : null,
  isLoading: false,
  message: null,
  isSuccess: false,
  error: undefined,
  isUserUpdated: false
};

export const registerAsync = createAsyncThunk<
  RegisterResponse,
  RegisterCommand,
  { rejectValue: ApiError }
>("auth/register", async (user: RegisterCommand, thunkApi) => {
  const { data, error } = await RegisterUserService(user);

  if (error) {
    return thunkApi.rejectWithValue(error);
  }

  if (data) {
    setLocalStorageItem(localStorageKeys.user, data.user);
    setLocalStorageItem(localStorageKeys.token, data.token);
  }

  return data as RegisterResponse;
});

export const loginAsync = createAsyncThunk<
  LoginResponse,
  LoginCommand,
  { rejectValue: ApiError }
>("auth/login", async (user: LoginCommand, thunkApi) => {
  const { data, error } = await LoginService(user);

  if (error) {
    return thunkApi.rejectWithValue(error);
  }

  if (data) {
    setLocalStorageItem(localStorageKeys.user, data.user);
    setLocalStorageItem(localStorageKeys.token, data.token);
  }

  return data as LoginResponse;
});

export const forgotPasswordAsync = createAsyncThunk<
  ForgotPasswordResponse,
  ForgotPasswordCommand,
  { rejectValue: ApiError }
>(
  "auth/forgotPassword",
  async (forgotPasswordCommand: ForgotPasswordCommand, thunkApi) => {
    const { data, error } = await ForgotPasswordService(forgotPasswordCommand);
    if (error) {
      return thunkApi.rejectWithValue(error);
    }

    reset();
    return data as ForgotPasswordResponse;
  }
);

export const verifyResetCodeAsync = createAsyncThunk<
  VerifyResetCodeResponse,
  VerifyResetCodeCommand,
  { rejectValue: ApiError }
>(
  "auth/verifyResetCode",
  async (verifyResetCodeCommand: VerifyResetCodeCommand, thunkApi) => {
    const { data, error } = await VerifyResetCodeService(
      verifyResetCodeCommand
    );
    if (error) {
      return thunkApi.rejectWithValue(error);
    }

    if(data){
      setLocalStorageItem(localStorageKeys.userInPasswordResetId, data?.userId);
      setLocalStorageItem(localStorageKeys.resetLink, data?.resetLink);
    }

    return data as VerifyResetCodeResponse;
  }
);

export const resetPasswordAsync = createAsyncThunk<
  ResetPasswordResponse,
  ResetPasswordCommand,
  { rejectValue: ApiError }
>(
  "auth/resetPassword",
  async (resetPasswordCommand: ResetPasswordCommand, thunkApi) => {
    const {data, error} = await ResetPasswordService(resetPasswordCommand);
    if(error){
      return thunkApi.rejectWithValue(error);
    }
    return data as ResetPasswordResponse;
  }
);

export const updateProfileAsync = createAsyncThunk<
  UpdateProfileResponse,
  UpdateProfileCommand,
  { rejectValue: ApiError }
>(
  "auth/updateProfile",
  async (updateProfileCommand: UpdateProfileCommand, thunkApi) => {
    const { data, error } = await UpdateProfileService(updateProfileCommand);

    if (error) {
      return thunkApi.rejectWithValue(error);
    }

    if (data) {
      setLocalStorageItem(localStorageKeys.user, data.user);
    }

    return data as UpdateProfileResponse;
  }
);

export const updatePasswordAsync = createAsyncThunk<
  UpdatePasswordResponse,
  UpdatePasswordCommand,
  { rejectValue: ApiError }
>(
  "auth/updatePassword",
  async (updatePasswordCommand: UpdatePasswordCommand, thunkApi) => {
    const { data, error } = await UpdatePasswordService(updatePasswordCommand);

    if (error) {
      return thunkApi.rejectWithValue(error);
    }

    return data as UpdatePasswordResponse;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isLoading = false;
      state.message = null;
      state.isSuccess = false;
      state.isUserUpdated = false;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    reset: (state) => {
      state.isLoading = false;
      state.message = null;
      state.isSuccess = false;
      state.error = undefined;
      state.isUserUpdated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerAsync.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
      })
      .addCase(
        registerAsync.fulfilled,
        (state, action: PayloadAction<RegisterResponse>) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.isSuccess = true;
        }
      )
      .addCase(
        registerAsync.rejected,
        (state, action: PayloadAction<ApiError | undefined>) => {
          state.isLoading = false;
          state.error = action.payload;
        }
      )
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
      })
      .addCase(
        loginAsync.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.message = action.payload.message || "Login success";
          state.isSuccess = true;
          state.error = undefined;
        }
      )
      .addCase(
        loginAsync.rejected,
        (state, action: PayloadAction<ApiError | undefined>) => {
          state.isLoading = false;
          state.error = action.payload;
          state.isSuccess = false;
        }
      )
      .addCase(updateProfileAsync.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
      })
      .addCase(
        updateProfileAsync.fulfilled,
        (state, action: PayloadAction<UpdateProfileResponse>) => {
          state.isLoading = false;
          state.user = action.payload.user;
          state.message = action.payload.message || "Update profile success";
          state.isSuccess = true;
          state.error = undefined;
          state.isUserUpdated = true;
        }
      )
      .addCase(
        updateProfileAsync.rejected,
        (state, action: PayloadAction<ApiError | undefined>) => {
          state.isLoading = false;
          state.error = action.payload;
          state.isSuccess = false;
        }
      )
      .addCase(forgotPasswordAsync.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
      })
      .addCase(forgotPasswordAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.message = "Ok";
        state.isSuccess = true;
        state.error = undefined;
      })
      .addCase(
        forgotPasswordAsync.rejected,
        (state, action: PayloadAction<ApiError | undefined>) => {
          state.isLoading = false;
          state.isSuccess = false;
          state.error = action.payload;
        }
      )
      .addCase(verifyResetCodeAsync.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
      })
      .addCase(verifyResetCodeAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.message = "Ok";
        state.isSuccess = true;
        state.error = undefined;
      })
      .addCase(
        verifyResetCodeAsync.rejected,
        (state, action: PayloadAction<ApiError | undefined>) => {
          state.isLoading = false;
          state.error = action.payload;
          state.isSuccess = false;
        }
      )
      .addCase(resetPasswordAsync.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
      })
      .addCase(resetPasswordAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.message = "Ok";
        state.isSuccess = true;
        state.error = undefined;
      })
      .addCase(
        resetPasswordAsync.rejected,
        (state, action: PayloadAction<ApiError | undefined>) => {
          state.isLoading = false;
          state.error = action.payload;
          state.isSuccess = false;
        }
      );
  },
});

export const { logout, reset } = authSlice.actions;
export default authSlice.reducer;
