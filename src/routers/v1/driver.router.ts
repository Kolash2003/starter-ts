import express from 'express';
import { registerDriverHandler, getDriverProfileHandler, updateLocationHandler, updateStatusHandler, getNearbyDriversHandler } from '../../modules/drivers/controller';
import { registerDriverSchema, updateDriverLocationSchema, updateDriverStatusSchema } from '../../modules/drivers/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { rbacMiddleware } from '../../middlewares/rbac.middleware';

const driverRouter = express.Router();

driverRouter.post('/register', authMiddleware, rbacMiddleware('DRIVER'), validateRequestBody(registerDriverSchema), registerDriverHandler);
driverRouter.get('/profile', authMiddleware, rbacMiddleware('DRIVER'), getDriverProfileHandler);
driverRouter.put('/location', authMiddleware, rbacMiddleware('DRIVER'), validateRequestBody(updateDriverLocationSchema), updateLocationHandler);
driverRouter.put('/status', authMiddleware, rbacMiddleware('DRIVER'), validateRequestBody(updateDriverStatusSchema), updateStatusHandler);
driverRouter.get('/nearby', authMiddleware, getNearbyDriversHandler);

export default driverRouter;
