import { z } from 'zod';

export const registerSchema = z.object({
    email: z.string().email(),
    phone: z.string().min(10).max(15),
    password: z.string().min(6),
    role: z.enum(['RIDER', 'DRIVER']).default('RIDER'),
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const verifyOtpSchema = z.object({
    phone: z.string().min(10).max(15),
    otp: z.string().length(6),
});

export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1),
});
