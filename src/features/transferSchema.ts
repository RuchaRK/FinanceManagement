import { z } from "zod";

export const transferSchema = z.object({
  recipient: z.string().min(1, "Minimun one letter required"),
  account: z
    .string()
    .regex(/^\d{8,12}$/, "Account number must be 8 to 12 digits"),
  amount: z.number().gt(0, "Grated than zero numbers required."),
  note: z.string().max(100, "Maximun 100 charas required").optional(),
});

export type TransferSchemas = z.infer<typeof transferSchema>;
