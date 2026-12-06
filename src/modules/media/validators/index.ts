import { z } from 'zod';

export const uploadMediaSchema = z.object({
    type: z.enum(['profile', 'document']),
});
