import { z } from "zod";

export const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export const signupSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  address: z.string().max(400),
  password: z.string().regex(passwordRegex)
});

export const adminCreateUserSchema = signupSchema.extend({
  role: z.enum(["ADMIN","USER","OWNER"])
});

export const ratingSchema = z.object({
  storeId: z.string().uuid(),
  value: z.number().int().min(1).max(5)
});
