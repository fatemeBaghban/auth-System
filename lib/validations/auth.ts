import { z } from "zod";

export const PhoneSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "شماره تلفن الزامی است")
    .regex(/^09\d{9}$/, "شماره تلفن باید ۱۱ رقم باشد و با ۰۹ شروع شود")
    .length(11, "شماره تلفن باید دقیقاً 11 رقم باشد"),
});

export type PhoneFormData = z.infer<typeof PhoneSchema>;
