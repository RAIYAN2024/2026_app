declare global {
  interface LoginPayload {
    identifier: string;
    password: string;
  }
  interface LoginResponse {
    success: boolean;
    message: string;
    code: string;
  }
}
export {};
