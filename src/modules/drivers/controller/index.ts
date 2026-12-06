import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse } from '../../../common/utils';
import * as driverService from '../service';

export const registerDriverHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await driverService.registerDriver(req.user!.userId, req.body);
        successResponse(res, result, 201, 'Driver registered');
    } catch (err) { next(err); }
};

export const getDriverProfileHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await driverService.getDriverProfile(req.user!.userId);
        successResponse(res, result, 200, 'Driver profile');
    } catch (err) { next(err); }
};

export const updateLocationHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { lat, lng } = req.body;
        const result = await driverService.updateLocation(req.user!.userId, lat, lng);
        successResponse(res, result, 200, 'Location updated');
    } catch (err) { next(err); }
};

export const updateStatusHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { isOnline } = req.body;
        const result = await driverService.updateOnlineStatus(req.user!.userId, isOnline);
        successResponse(res, result, 200, 'Status updated');
    } catch (err) { next(err); }
};

export const getNearbyDriversHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const lat = parseFloat(req.query.lat as string);
        const lng = parseFloat(req.query.lng as string);
        const radius = parseFloat(req.query.radius as string) || 5;
        const result = await driverService.getNearbyDrivers(lat, lng, radius);
        successResponse(res, result, 200, 'Nearby drivers');
    } catch (err) { next(err); }
};
