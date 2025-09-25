import { UserDto } from "./UserDto";

export interface RegisterResponse {
    user: UserDto;
    message: string;
    isSuccess: boolean;
    token: string
}