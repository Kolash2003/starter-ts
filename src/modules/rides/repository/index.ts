import { prisma } from '../../../config/prisma.config';

export const createRide = async (data: {
    riderId: string; pickupLat: number; pickupLng: number;
    dropoffLat: number; dropoffLng: number; pickupAddress: string;
    dropoffAddress: string; distance: number; estimatedFare: number;
}) => {
    return prisma.ride.create({ data: { ...data, status: 'SEARCHING' } });
};

export const findRideById = async (id: string) => {
    return prisma.ride.findUnique({
        where: { id },
        include: { rider: { include: { user: true } }, driver: { include: { user: true } } },
    });
};

export const acceptRide = async (rideId: string, driverId: string) => {
    return prisma.ride.update({
        where: { id: rideId },
        data: { driverId, status: 'ACCEPTED' },
    });
};

export const updateRideStatus = async (rideId: string, status: string, extra?: Record<string, any>) => {
    return prisma.ride.update({ where: { id: rideId }, data: { status: status as any, ...extra } });
};

export const findRidesByRider = async (riderId: string, page: number, limit: number) => {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        prisma.ride.findMany({ where: { riderId }, skip, take: limit, orderBy: { createdAt: 'desc' }, include: { driver: true } }),
        prisma.ride.count({ where: { riderId } }),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const findRidesByDriver = async (driverId: string, page: number, limit: number) => {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        prisma.ride.findMany({ where: { driverId }, skip, take: limit, orderBy: { createdAt: 'desc' }, include: { rider: true } }),
        prisma.ride.count({ where: { driverId } }),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const findPendingRides = async () => {
    return prisma.ride.findMany({
        where: { status: 'SEARCHING' },
        include: { rider: { include: { user: true } } },
        orderBy: { createdAt: 'asc' },
    });
};
