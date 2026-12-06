import { prisma } from '../../../config/prisma.config';

export const findUserById = async (id: string) => {
    return prisma.user.findUnique({
        where: { id },
        include: { rider: true, driver: true },
    });
};

export const updateRiderProfile = async (userId: string, data: { name?: string; profileImageUrl?: string }) => {
    return prisma.rider.update({
        where: { userId },
        data,
    });
};

export const getAllUsers = async (page: number, limit: number) => {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        prisma.user.findMany({ skip, take: limit, include: { rider: true, driver: true } }),
        prisma.user.count(),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};
