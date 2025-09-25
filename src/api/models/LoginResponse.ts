import { UserDto } from "./UserDto";

export interface LoginResponse {
    user: UserDto;
    message: string | undefined;
    token: string;
    isSuccess: boolean;
}