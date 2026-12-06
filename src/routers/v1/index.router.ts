import express from 'express';
import pingRouter from './ping.router';
import authRouter from './auth.router';
import userRouter from './user.router';
import driverRouter from './driver.router';
import rideRouter from './ride.router';
import paymentRouter from './payment.router';
import mediaRouter from './media.router';
import notificationRouter from './notification.router';
import adminRouter from './admin.router';

const v1Router = express.Router();

v1Router.use('/ping', pingRouter);
v1Router.use('/auth', authRouter);
v1Router.use('/users', userRouter);
v1Router.use('/drivers', driverRouter);
v1Router.use('/rides', rideRouter);
v1Router.use('/payments', paymentRouter);
v1Router.use('/media', mediaRouter);
v1Router.use('/notifications', notificationRouter);
v1Router.use('/admin', adminRouter);

export default v1Router;
