import { z } from 'zod';

export const adminUpdateUserSchema = z.object({
    role: z.enum(['RIDER', 'DRIVER', 'ADMIN', 'SUPPORT']).optional(),
    isVerified: z.boolean().optional(),
});
