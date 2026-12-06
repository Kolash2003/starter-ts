import { prisma } from '../../../config/prisma.config';

export const createPayment = async (data: { rideId: string; razorpayOrderId: string; amount: number; currency: string }) => {
    return prisma.payment.create({ data });
};

export const findPaymentByOrderId = async (razorpayOrderId: string) => {
    return prisma.payment.findUnique({ where: { razorpayOrderId } });
};

export const findPaymentByPaymentId = async (razorpayPaymentId: string) => {
    return prisma.payment.findUnique({ where: { razorpayPaymentId } });
};

export const updatePaymentStatus = async (id: string, data: { status: string; razorpayPaymentId?: string; method?: string }) => {
    return prisma.payment.update({
        where: { id },
        data: {
            status: data.status as any,
            ...(data.razorpayPaymentId && { razorpayPaymentId: data.razorpayPaymentId }),
            ...(data.method && { method: data.method }),
        },
    });
};

export const findPaymentByRideId = async (rideId: string) => {
    return prisma.payment.findUnique({ where: { rideId } });
};
