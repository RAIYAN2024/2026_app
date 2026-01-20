import { JwtPayload } from "@/middlewares/auth"; // import your JwtPayload if needed

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
      };
    }
  }
}
