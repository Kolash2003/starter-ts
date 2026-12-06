import { prisma } from '../../../config/prisma.config';

export const getAllUsersAdmin = async (page: number, limit: number) => {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        prisma.user.findMany({ skip, take: limit, include: { rider: true, driver: true }, orderBy: { createdAt: 'desc' } }),
        prisma.user.count(),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

export const updateUserByAdmin = async (userId: string, data: { role?: string; isVerified?: boolean }) => {
    return prisma.user.update({ where: { id: userId }, data: { ...data, role: data.role as any } });
};

export const deleteUserByAdmin = async (userId: string) => {
    return prisma.user.delete({ where: { id: userId } });
};

export const getDashboardStats = async () => {
    const [totalUsers, totalRides, totalDrivers, activeRides] = await Promise.all([
        prisma.user.count(),
        prisma.ride.count(),
        prisma.driver.count(),
        prisma.ride.count({ where: { status: { in: ['SEARCHING', 'ACCEPTED', 'IN_PROGRESS'] } } }),
    ]);
    return { totalUsers, totalRides, totalDrivers, activeRides };
};

export const getAllRidesAdmin = async (page: number, limit: number) => {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        prisma.ride.findMany({ skip, take: limit, include: { rider: true, driver: true }, orderBy: { createdAt: 'desc' } }),
        prisma.ride.count(),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};
