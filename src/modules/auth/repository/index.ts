import { prisma } from '../../../config/prisma.config';

export const findUserByEmail = async (email: string) => {
    return prisma.user.findUnique({ where: { email } });
};

export const findUserByPhone = async (phone: string) => {
    return prisma.user.findUnique({ where: { phone } });
};

export const createUser = async (data: { email: string; phone: string; password: string; role: string }) => {
    return prisma.user.create({ data: { ...data, role: data.role as any } });
};

export const updateUser = async (id: string, data: { isVerified?: boolean }) => {
    return prisma.user.update({ where: { id }, data });
};

export const createOtp = async (phone: string, otp: string, expiresAt: Date) => {
    return prisma.otpVerification.create({ data: { phone, otp, expiresAt } });
};

export const findValidOtp = async (phone: string, otp: string) => {
    return prisma.otpVerification.findFirst({
        where: { phone, otp, verified: false, expiresAt: { gte: new Date() } },
        orderBy: { createdAt: 'desc' },
    });
};

export const markOtpVerified = async (id: string) => {
    return prisma.otpVerification.update({ where: { id }, data: { verified: true } });
};

export const saveRefreshToken = async (userId: string, token: string, expiresAt: Date) => {
    return prisma.refreshToken.create({ data: { userId, token, expiresAt } });
};

export const findRefreshToken = async (token: string) => {
    return prisma.refreshToken.findUnique({ where: { token } });
};

export const deleteRefreshToken = async (id: string) => {
    return prisma.refreshToken.delete({ where: { id } });
};

export const deleteUserRefreshTokens = async (userId: string) => {
    return prisma.refreshToken.deleteMany({ where: { userId } });
};
