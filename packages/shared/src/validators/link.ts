import { z } from 'zod';

export const createLinkSchema = z.object({
  originalUrl: z.string().url('Invalid URL format'),
  customShortCode: z
    .string()
    .min(3, 'Short code must be at least 3 characters')
    .max(20, 'Short code must be at most 20 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Short code can only contain letters, numbers, dashes, and underscores')
    .optional(),
  expiresAt: z.string().datetime().optional(),
});

export const updateLinkSchema = z.object({
  originalUrl: z.string().url('Invalid URL format').optional(),
  isActive: z.boolean().optional(),
  expiresAt: z.string().datetime().nullable().optional(),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
export type UpdateLinkInput = z.infer<typeof updateLinkSchema>;
