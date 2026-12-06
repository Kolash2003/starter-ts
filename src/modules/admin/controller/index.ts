import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse, paginatedResponse } from '../../../common/utils';
import * as adminService from '../service';

export const listUsersHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await adminService.listUsers(page, limit);
        paginatedResponse(res, result.data, result.page, result.limit, result.total);
    } catch (err) { next(err); }
};

export const updateUserHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId } = req.params;
        const result = await adminService.updateUser(userId, req.body);
        successResponse(res, result, 200, 'User updated');
    } catch (err) { next(err); }
};

export const deleteUserHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId } = req.params;
        const result = await adminService.deleteUser(userId);
        successResponse(res, result, 200, 'User deleted');
    } catch (err) { next(err); }
};

export const getStatsHandler = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await adminService.getStats();
        successResponse(res, result, 200, 'Dashboard stats');
    } catch (err) { next(err); }
};

export const listRidesHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await adminService.listRides(page, limit);
        paginatedResponse(res, result.data, result.page, result.limit, result.total);
    } catch (err) { next(err); }
};
