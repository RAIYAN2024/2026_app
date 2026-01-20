declare global {
  interface LoginRequst {
    identifier: string;
    password: string;
    deviceId?: string;
  }

  interface LoginResponse {
    success: boolean;
    message: string;
    code: string;
  }
}
export {};
