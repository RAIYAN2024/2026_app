import { z } from "zod";

const bdPhoneRegex = /^(?:\+8801|01)[3-9]\d{8}$/;

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "required")
    .refine(
      (value) => z.email().safeParse(value).success || bdPhoneRegex.test(value),
      {
        message: "invalid_email_or_phone",
      }
    ),

  password: z.string().min(1, "required"),
});

export type LoginData = z.infer<typeof loginSchema>;
