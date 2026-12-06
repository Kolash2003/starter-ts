import express from 'express';
import { sendNotificationHandler, getUserNotificationsHandler } from '../../modules/notifications/controller';
import { sendNotificationSchema } from '../../modules/notifications/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { rbacMiddleware } from '../../middlewares/rbac.middleware';

const notificationRouter = express.Router();

notificationRouter.post('/send', authMiddleware, rbacMiddleware('ADMIN', 'SUPPORT'), validateRequestBody(sendNotificationSchema), sendNotificationHandler);
notificationRouter.get('/', authMiddleware, getUserNotificationsHandler);

export default notificationRouter;
