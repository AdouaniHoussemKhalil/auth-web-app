import { UserDto } from "./UserDto";

export interface UpdateProfileResponse {
    user: UserDto;
    message: string;
    isSuccess: boolean;
}