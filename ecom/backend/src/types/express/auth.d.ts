declare global {
  namespace Express {
    interface Request {
      auth?: {
        id: string;
        role: string;
        jti: string;
      };
    }
  }
}
export {};
