import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  subject: z.string().trim().min(4, "Subject must be at least 4 characters.").max(140),
  message: z.string().trim().min(20, "Message must be at least 20 characters.").max(4000),
  company: z.string().max(0).optional()
});

export type ContactInput = z.infer<typeof contactSchema>;
