import { z } from "zod";
import { ERROR_MESSAGES } from '../constants/errorMessages';

export const loginSchema = z.object({
  loginid: z.string().min(1, { message: ERROR_MESSAGES.LOGIN.LOGINID_FAILED_01 }),
  password: z
    .string()
    .refine((val) => val.length > 0, {
      message: ERROR_MESSAGES.LOGIN.PASSWORD_FAILED_01,
    }),
});

export type LoginFormInputs = z.infer<typeof loginSchema>;
