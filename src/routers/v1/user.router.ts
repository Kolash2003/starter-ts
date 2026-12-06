import express from 'express';
import { getProfileHandler, updateProfileHandler, listUsersHandler } from '../../modules/users/controller';
import { updateProfileSchema } from '../../modules/users/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { rbacMiddleware } from '../../middlewares/rbac.middleware';

const userRouter = express.Router();

userRouter.use(authMiddleware);
userRouter.get('/profile', getProfileHandler);
userRouter.put('/profile', validateRequestBody(updateProfileSchema), updateProfileHandler);
userRouter.get('/', rbacMiddleware('ADMIN'), listUsersHandler);

export default userRouter;
