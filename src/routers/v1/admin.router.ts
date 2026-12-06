import express from 'express';
import { listUsersHandler, updateUserHandler, deleteUserHandler, getStatsHandler, listRidesHandler } from '../../modules/admin/controller';
import { adminUpdateUserSchema } from '../../modules/admin/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { rbacMiddleware } from '../../middlewares/rbac.middleware';

const adminRouter = express.Router();

adminRouter.use(authMiddleware, rbacMiddleware('ADMIN'));
adminRouter.get('/stats', getStatsHandler);
adminRouter.get('/users', listUsersHandler);
adminRouter.put('/users/:userId', validateRequestBody(adminUpdateUserSchema), updateUserHandler);
adminRouter.delete('/users/:userId', deleteUserHandler);
adminRouter.get('/rides', listRidesHandler);

export default adminRouter;
