import { z } from "zod";

const bdPhoneRegex = /^(?:\+880|880|0)?1[3-9]\d{8}$/;

export const LoginSchema = z.object({
  identifier: z
    .string()
    .min(1, "required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailRegex.test(value) || bdPhoneRegex.test(value);
      },
      {
        message: "Enter a valid email or phone number",
      }
    ),

  password: z.string().min(1, "required"),
});

export type LoginData = z.infer<typeof LoginSchema>;
