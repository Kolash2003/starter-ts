import { NextFunction, Request, Response } from 'express';
import { ForbiddenError } from '../utils/errors/app.error';

export const rbacMiddleware = (...allowedRoles: string[]) => {
    return (req: Request, _res: Response, next: NextFunction) => {
        if (!req.user) {
            return next(new ForbiddenError('Authentication required'));
        }
        if (!allowedRoles.includes(req.user.role)) {
            return next(new ForbiddenError('Insufficient permissions'));
        }
        next();
    };
};
