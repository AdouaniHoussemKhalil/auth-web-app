 export interface VerifyResetCodeResponse{
    isSuccess: boolean;
    message: string;
    userId: string;
    resetLink: string;
 }