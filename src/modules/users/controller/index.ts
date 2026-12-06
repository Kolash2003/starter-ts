import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse, paginatedResponse } from '../../../common/utils';
import * as userService from '../service';

export const getProfileHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await userService.getUserProfile(req.user!.userId);
        successResponse(res, user, 200, 'User profile');
    } catch (err) { next(err); }
};

export const updateProfileHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await userService.updateProfile(req.user!.userId, req.body);
        successResponse(res, result, 200, 'Profile updated');
    } catch (err) { next(err); }
};

export const listUsersHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await userService.listUsers(page, limit);
        paginatedResponse(res, result.data, result.page, result.limit, result.total);
    } catch (err) { next(err); }
};
