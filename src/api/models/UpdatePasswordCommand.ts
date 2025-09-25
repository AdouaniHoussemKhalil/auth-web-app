export interface UpdatePasswordCommand{
    userId: string,
    currentPassword: string;
    password: string;
}