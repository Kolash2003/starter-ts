import { NextFunction, Request, Response } from 'express';
import { successResponse } from '../../../common/utils';
import * as paymentService from '../service';

export const createOrderHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rideId, amount } = req.body;
        const result = await paymentService.createOrder(rideId, amount);
        successResponse(res, result, 201, 'Payment order created');
    } catch (err) { next(err); }
};

export const webhookHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const signature = req.headers['x-razorpay-signature'] as string;
        const result = await paymentService.verifyWebhook(req.body, signature);
        successResponse(res, result, 200, 'Webhook processed');
    } catch (err) { next(err); }
};

export const getPaymentStatusHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rideId } = req.params;
        const result = await paymentService.getPaymentStatus(rideId);
        successResponse(res, result, 200, 'Payment status');
    } catch (err) { next(err); }
};
