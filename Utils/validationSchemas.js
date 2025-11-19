import * as zod from "zod";

export const signUpSchema = zod.object({
  name: zod.string().max(100),
  username: zod.string().transform((val) => val.toLowerCase()),
  email: zod.string().email(),
  password: zod.string().min(8).max(32),
});

export const signInSchema = zod.object({
  username: zod.string().transform((val) => val.toLowerCase()),
  password: zod.string().min(8).max(32),
});

export const courseSchema = zod.object({
  title: zod.string().max(100),
  description: zod.string().max(1000),
  price: zod.number().min(0),
  imageUrl: zod.string().url().optional().or(zod.literal("")),
});
