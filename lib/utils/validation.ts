import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .trim()
    .min(2, { message: 'Name must be at least 2 characters' })
    .max(50, { message: 'Name cannot exceed 50 characters' }),
  email: z
    .string({ required_error: 'Email is required' })
    .trim()
    .email({ message: 'Please enter a valid email address' }),
  subject: z
    .string({ required_error: 'Subject is required' })
    .trim()
    .min(2, { message: 'Subject must be at least 2 characters' })
    .max(100, { message: 'Subject cannot exceed 100 characters' }),
  message: z
    .string({ required_error: 'Message is required' })
    .trim()
    .min(10, { message: 'Message must be at least 10 characters' })
    .max(2000, { message: 'Message cannot exceed 2000 characters' }),
  website: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
