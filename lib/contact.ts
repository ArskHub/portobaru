import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().min(1).email().max(200),
  message: z.string().trim().min(1).max(5000),
});

export type ContactValues = z.infer<typeof contactSchema>;
