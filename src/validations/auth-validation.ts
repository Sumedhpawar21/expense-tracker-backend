import { z } from "zod";

export const registerSchema = z.object({
  full_name: z.string().min(2, "Full name must be at least 2 characters long"),
  email_id: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

export const loginSchema = z.object({
  email_id: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});
