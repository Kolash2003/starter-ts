import { z } from 'zod';

export const registerDriverSchema = z.object({
    name: z.string().min(1),
    licenseNumber: z.string().min(1),
    vehicleType: z.enum(['SEDAN', 'SUV', 'HATCHBACK', 'BIKE', 'AUTO']),
    vehicleNumber: z.string().min(1),
    vehicleColor: z.string().min(1),
    vehicleModel: z.string().min(1),
});

export const updateDriverLocationSchema = z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
});

export const updateDriverStatusSchema = z.object({
    isOnline: z.boolean(),
});
