import express from 'express';
import { requestRideHandler, acceptRideHandler, updateRideStatusHandler, getRideDetailsHandler, getRiderRidesHandler, getDriverRidesHandler } from '../../modules/rides/controller';
import { createRideSchema, acceptRideSchema, updateRideStatusSchema } from '../../modules/rides/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { rbacMiddleware } from '../../middlewares/rbac.middleware';

const rideRouter = express.Router();

rideRouter.post('/request', authMiddleware, rbacMiddleware('RIDER'), validateRequestBody(createRideSchema), requestRideHandler);
rideRouter.post('/accept', authMiddleware, rbacMiddleware('DRIVER'), validateRequestBody(acceptRideSchema), acceptRideHandler);
rideRouter.patch('/:rideId/status', authMiddleware, validateRequestBody(updateRideStatusSchema), updateRideStatusHandler);
rideRouter.get('/:rideId', authMiddleware, getRideDetailsHandler);
rideRouter.get('/rider/history', authMiddleware, rbacMiddleware('RIDER'), getRiderRidesHandler);
rideRouter.get('/driver/history', authMiddleware, rbacMiddleware('DRIVER'), getDriverRidesHandler);

export default rideRouter;
