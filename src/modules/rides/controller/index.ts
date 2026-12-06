import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse, paginatedResponse } from '../../../common/utils';
import * as rideService from '../service';

export const requestRideHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await rideService.requestRide(req.user!.userId, req.body);
        successResponse(res, result, 201, 'Ride requested');
    } catch (err) { next(err); }
};

export const acceptRideHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rideId } = req.body;
        const result = await rideService.acceptRideRequest(req.user!.userId, rideId);
        successResponse(res, result, 200, 'Ride accepted');
    } catch (err) { next(err); }
};

export const updateRideStatusHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rideId } = req.params;
        const { status } = req.body;
        const result = await rideService.updateStatus(req.user!.userId, rideId, status);
        successResponse(res, result, 200, 'Ride status updated');
    } catch (err) { next(err); }
};

export const getRideDetailsHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { rideId } = req.params;
        const result = await rideService.getRideDetails(rideId);
        successResponse(res, result, 200, 'Ride details');
    } catch (err) { next(err); }
};

export const getRiderRidesHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await rideService.getRiderRides(req.user!.userId, page, limit);
        paginatedResponse(res, result.data, result.page, result.limit, result.total);
    } catch (err) { next(err); }
};

export const getDriverRidesHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const result = await rideService.getDriverRides(req.user!.userId, page, limit);
        paginatedResponse(res, result.data, result.page, result.limit, result.total);
    } catch (err) { next(err); }
};
