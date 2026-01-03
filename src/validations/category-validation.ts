import { z } from "zod";

export const categorySchema = z.object({
  category_title: z.string().min(3).max(50),
  category_description: z.string().optional(),
  category_color: z.string().min(3).optional(),
});
