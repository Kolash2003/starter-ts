import express from 'express';
import { createOrderHandler, webhookHandler, getPaymentStatusHandler } from '../../modules/payments/controller';
import { createPaymentSchema } from '../../modules/payments/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';

const paymentRouter = express.Router();

paymentRouter.post('/create-order', authMiddleware, validateRequestBody(createPaymentSchema), createOrderHandler);
paymentRouter.post('/webhook', express.raw({ type: 'application/json' }), webhookHandler);
paymentRouter.get('/status/:rideId', authMiddleware, getPaymentStatusHandler);

export default paymentRouter;
