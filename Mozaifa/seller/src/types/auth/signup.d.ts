declare global {
  interface RequestVerifySignupOtp {
    email: string;
    otp: string;
  }
  interface ResponseVerifySignupOtp {
    success: boolean;
    message: string;
    code: string;
  }
  interface RequestSendSignupOtp {
    email: string;
  }
  interface ResponseSendSignupOtp {
    success: boolean;
    message: string;
    code: string;
  }
  interface RequestSignup {
    email: string;
    phone: string;
    password: string;
    store_name: { en: string };
    seller_type: string;
  }
  interface ResponseSignup {
    success: boolean;
    message: string;
    code: string;
  }
}

export {};
