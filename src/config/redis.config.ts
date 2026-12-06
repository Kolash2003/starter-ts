import Redis from 'ioredis';
import { env } from './index';

export const redisClient = new Redis({
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
});

redisClient.on('error', (err) => {
    console.error('Redis connection error:', err);
});
