import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]),
  PORT: z.coerce.number().default(3000),

  AWS_REGION: z.string(),

  WEBHOOK_SECRET: z.string(),

  DATABASE_URL: z.string(),
});

export const env = envSchema.parse(process.env);
