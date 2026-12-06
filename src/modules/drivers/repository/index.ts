import { prisma } from '../../../config/prisma.config';

export const createDriver = async (userId: string, data: {
    name: string; licenseNumber: string; vehicleType: string;
    vehicleNumber: string; vehicleColor: string; vehicleModel: string;
}) => {
    return prisma.driver.create({ data: { userId, ...data, vehicleType: data.vehicleType as any } });
};

export const findDriverById = async (id: string) => {
    return prisma.driver.findUnique({ where: { id }, include: { user: true } });
};

export const findDriverByUserId = async (userId: string) => {
    return prisma.driver.findUnique({ where: { userId }, include: { user: true } });
};

export const updateDriverLocation = async (id: string, lat: number, lng: number) => {
    return prisma.driver.update({ where: { id }, data: { currentLat: lat, currentLng: lng } });
};

export const updateDriverStatus = async (id: string, isOnline: boolean) => {
    return prisma.driver.update({
        where: { id },
        data: { isOnline, status: isOnline ? 'AVAILABLE' : 'OFFLINE' },
    });
};

export const findNearbyDrivers = async (lat: number, lng: number, radiusKm: number) => {
    const latDelta = radiusKm / 111;
    const lngDelta = radiusKm / (111 * Math.cos(lat * Math.PI / 180));

    return prisma.driver.findMany({
        where: {
            isOnline: true,
            status: 'AVAILABLE',
            currentLat: { gte: lat - latDelta, lte: lat + latDelta },
            currentLng: { gte: lng - lngDelta, lte: lng + lngDelta },
        },
        include: { user: true },
    });
};

export const updateDriverRating = async (id: string, rating: number, totalTrips: number) => {
    return prisma.driver.update({ where: { id }, data: { rating, totalTrips } });
};
