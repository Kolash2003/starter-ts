import { z } from 'zod';

export const createPaymentSchema = z.object({
    rideId: z.string().uuid(),
    amount: z.number().positive(),
});

export const webhookSchema = z.object({
    razorpay_order_id: z.string(),
    razorpay_payment_id: z.string(),
    razorpay_signature: z.string(),
});
