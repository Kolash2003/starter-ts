import { NextFunction, Request, Response } from 'express';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import { redisClient } from '../config/redis.config';
import { TooManyRequestsError } from '../utils/errors/app.error';

export const rateLimitMiddleware = (points: number = 100, duration: number = 60) => {
    const limiter = new RateLimiterRedis({
        storeClient: redisClient,
        keyPrefix: 'rl',
        points,
        duration,
    });

    return async (req: Request, _res: Response, next: NextFunction) => {
        try {
            const key = req.ip || 'unknown';
            await limiter.consume(key);
            next();
        } catch {
            next(new TooManyRequestsError('Too many requests, please try again later'));
        }
    };
};
