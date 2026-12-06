import { z } from 'zod';

export const createRideSchema = z.object({
    pickupLat: z.number().min(-90).max(90),
    pickupLng: z.number().min(-180).max(180),
    dropoffLat: z.number().min(-90).max(90),
    dropoffLng: z.number().min(-180).max(180),
    pickupAddress: z.string().min(1),
    dropoffAddress: z.string().min(1),
});

export const acceptRideSchema = z.object({
    rideId: z.string().uuid(),
});

export const updateRideStatusSchema = z.object({
    status: z.enum(['DRIVER_ARRIVING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']),
});
