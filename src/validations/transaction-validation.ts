import { z } from "zod";

export const createTransactionSchema = z.object({
  transaction_title: z.string().min(1, "Transaction title is required"),
  transaction_description: z.string().optional(),
  transaction_type: z.enum(["INCOME", "EXPENSE"]),
  category_id: z.number().int("Category ID must be an integer"),
  transaction_amount: z
    .number()
    .min(0.01, "Transaction amount must be greater than 0"),
});
export const editTransactionSchema = z.object({
  transaction_title: z.string().min(1, "Transaction title is required"),
  transaction_description: z.string().optional(),
  transaction_type: z.enum(["INCOME", "EXPENSE"]),
  category_id: z.number().int("Category ID must be an integer"),
  transaction_amount: z
    .number()
    .min(0.01, "Transaction amount must be greater than 0"),
});
