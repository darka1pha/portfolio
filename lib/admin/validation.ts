import { z } from 'zod';
import { PROJECT_DOMAINS } from '@/lib/constants/projects';

const optionalHttpUrl = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined))
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Must be a valid http:// or https:// URL' }
  );

export const adminProjectInputSchema = z.object({
  originalSlug: z.string().trim().optional(),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2, 'Slug must be at least 2 characters')
    .max(60, 'Slug cannot exceed 60 characters')
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Slug must contain only lowercase letters, numbers, and hyphens'
    ),
  title: z.string().trim().min(2, 'Title is required').max(80),
  category: z.string().trim().min(2, 'Category is required').max(60),
  domain: z.enum(PROJECT_DOMAINS),
  tagline: z.string().trim().min(5, 'Tagline is required').max(160),
  description: z.string().trim().min(15, 'Description is required').max(1200),
  role: z.string().trim().min(2, 'Role is required').max(80),
  highlight: z
    .string()
    .trim()
    .max(60)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  impact: z
    .string()
    .trim()
    .max(300)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  featured: z.boolean(),
  liveUrl: optionalHttpUrl,
  githubUrl: optionalHttpUrl,
  tags: z
    .array(z.string().trim().min(1).max(40))
    .min(1, 'Add at least 1 technology tag')
    .max(15),
  metrics: z
    .array(
      z.object({
        value: z.string().trim().min(1).max(30),
        label: z.string().trim().min(1).max(50),
      })
    )
    .max(6),
  workflow: z
    .array(
      z.object({
        step: z.string().trim().min(1).max(60),
        detail: z.string().trim().min(1).max(220),
      })
    )
    .max(6),
  features: z
    .array(z.string().trim().min(3).max(260))
    .min(1, 'Add at least 1 key feature')
    .max(10),
  image: z.string().trim().optional(),
  blurDataURL: z.string().trim().optional(),
  newImageWebpDataUrl: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        return (
          val.startsWith('data:image/webp;base64,') && val.length < 4_500_000
        );
      },
      { message: 'Uploaded image must be a WebP image under 3.3 MB' }
    ),
  placement: z.enum(['top', 'bottom']).optional(),
});

export type AdminProjectInput = z.input<typeof adminProjectInputSchema>;
