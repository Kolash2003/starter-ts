import { prisma } from '../../../config/prisma.config';

export const updateRiderImage = async (userId: string, profileImageUrl: string) => {
    return prisma.rider.update({ where: { userId }, data: { profileImageUrl } });
};

export const updateDriverImage = async (userId: string, profileImageUrl: string) => {
    return prisma.driver.update({ where: { userId }, data: { profileImageUrl } });
};
