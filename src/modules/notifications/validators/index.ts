import { z } from 'zod';

export const sendNotificationSchema = z.object({
    userId: z.string().uuid(),
    type: z.enum(['SMS', 'EMAIL']),
    title: z.string().min(1),
    body: z.string().min(1),
});
