import crypto from 'crypto';
import { env } from '../../../config';
import { razorpayClient } from '../../../config/razorpay.config';
import { NotFoundError, BadRequestError } from '../../../utils/errors/app.error';
import * as paymentRepo from '../repository';
import * as rideRepo from '../../rides/repository';

export const createOrder = async (rideId: string, amount: number) => {
    const ride = await rideRepo.findRideById(rideId);
    if (!ride) throw new NotFoundError('Ride not found');

    const order = await razorpayClient.orders.create({
        amount: Math.round(amount * 100),
        currency: 'INR',
        receipt: `ride_${rideId}`,
    });

    const payment = await paymentRepo.createPayment({
        rideId,
        razorpayOrderId: order.id,
        amount,
        currency: 'INR',
    });

    return { orderId: order.id, amount: order.amount, currency: order.currency, paymentId: payment.id };
};

export const verifyWebhook = async (body: any, signature: string) => {
    const expectedSignature = crypto
        .createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET)
        .update(JSON.stringify(body))
        .digest('hex');

    if (signature !== expectedSignature) throw new BadRequestError('Invalid webhook signature');

    const event = body.payload?.payment?.entity;
    if (!event) return { message: 'Event processed' };

    const existingPayment = await paymentRepo.findPaymentByPaymentId(event.id);
    if (existingPayment) return { message: 'Already processed' };

    const payment = await paymentRepo.findPaymentByOrderId(event.order_id);
    if (!payment) throw new NotFoundError('Payment record not found');

    await paymentRepo.updatePaymentStatus(payment.id, {
        status: event.status === 'captured' ? 'SUCCESS' : 'FAILED',
        razorpayPaymentId: event.id,
        method: event.method,
    });

    if (event.status === 'captured') {
        await rideRepo.updateRideStatus(payment.rideId, 'COMPLETED', { paymentStatus: 'SUCCESS' });
    }

    return { message: 'Webhook processed' };
};

export const getPaymentStatus = async (rideId: string) => {
    const payment = await paymentRepo.findPaymentByRideId(rideId);
    if (!payment) throw new NotFoundError('Payment not found');
    return payment;
};
