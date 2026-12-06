import { prisma } from '../../../config/prisma.config';

export const createNotification = async (data: { userId: string; type: string; title: string; body: string; status: string }) => {
    return prisma.notification.create({ data: { ...data, type: data.type as any, status: data.status as any } });
};

export const updateNotificationStatus = async (id: string, status: string) => {
    return prisma.notification.update({ where: { id }, data: { status: status as any } });
};

export const findNotificationsByUser = async (userId: string, page: number, limit: number) => {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
        prisma.notification.findMany({ where: { userId }, skip, take: limit, orderBy: { createdAt: 'desc' } }),
        prisma.notification.count({ where: { userId } }),
    ]);
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};
