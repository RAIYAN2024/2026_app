declare global {
  interface ResponseLogin {
    success: boolean;
    message: string;
    code: string;
  }
  interface RequestLogin {
    identifier: string;
    password: string;
  }
}

export {};
