import { z } from "zod";
const passwordRules = z
  .string()

  .refine((val) => /[a-zA-Z]/.test(val), {
    message: "Password must contain at least 1 letter",
  })
  .refine((val) => /[!@#$%^&*(),.?":{}|<>]/.test(val), {
    message: "Password must contain at least 1 symbol",
  })
  .refine((val) => /[0-9]/.test(val), {
    message: "Password must contain at least 1 number",
  })

  .min(8, "Password must be at least 8 characters");

export const phoneRules = z
  .string()
  .nonempty("Phone number is required")
  .regex(/^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/, "Invalid phone number");

export const SignupSchema = z
  .object({
    email: z.email("invalid_email").min(1, "email_required"),
    otp: z.string().min(1, "required").max(6, "required"),
    store_name: z.object({
      en: z.string().min(1, "required"),
      bn: z.string().optional(),
    }),
    seller_type: z.enum(["individual", "corporate"]),
    phone: phoneRules,
    password: passwordRules,
    confirmPassword: passwordRules,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // sets error on confirmPassword field
  });

export type SignupData = z.infer<typeof SignupSchema>;
