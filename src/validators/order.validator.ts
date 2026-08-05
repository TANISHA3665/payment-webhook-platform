import { z } from "zod";

export const createOrderSchema = z.object({
    amount: z.number().positive(),
    currency: z.enum(["INR", "USD"]),
});

