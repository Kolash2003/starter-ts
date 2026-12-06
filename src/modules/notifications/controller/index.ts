import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse, paginatedResponse } from '../../../common/utils';
import * as notifService from '../service';

export const sendNotificationHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId, type, title, body } = req.body;
        const result = await notifService.sendNotification(userId, type, title, body);
        successResponse(res, result, 201, 'Notification sent');
    } catch (err) { next(err); }
};

export const getUserNotificationsHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await notifService.getUserNotifications(req.user!.userId, page, limit);
        paginatedResponse(res, result.data, result.page, result.limit, result.total);
    } catch (err) { next(err); }
};
