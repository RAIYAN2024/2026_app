import { z } from "zod";

// Email validation
const emailSchema = z.string().email({ message: "invalid_email" });

// BD phone validation
const bdPhoneSchema = z.string().regex(/^(?:\+8801|01)[0-9]{9}$/, {
  message: "invalid_phone",
});

// Main schema
export const LoginSchema = z.object({
  identifier: z
    .string()
    .min(1, { message: "required" })
    .refine(
      (val) =>
        emailSchema.safeParse(val).success ||
        bdPhoneSchema.safeParse(val).success,
      {
        message: "invalid_email",
      }
    ),
  password: z.string().min(1, { message: "required" }),
});

export type LoginFormData = z.infer<typeof LoginSchema>;
