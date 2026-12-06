import { Queue } from 'bullmq';
import { redisClient } from '../config/redis.config';
import { QUEUE_NAMES } from '../common/constants';

export const notificationQueue = new Queue(QUEUE_NAMES.NOTIFICATION, { connection: redisClient });
export const rideMatchingQueue = new Queue(QUEUE_NAMES.RIDE_MATCHING, { connection: redisClient });

export const addNotificationJob = async (data: { userId: string; type: string; title: string; body: string }) => {
    return notificationQueue.add('send-notification', data, { attempts: 3, backoff: { type: 'exponential', delay: 2000 } });
};

export const addRideMatchingJob = async (data: { rideId: string; pickupLat: number; pickupLng: number }) => {
    return rideMatchingQueue.add('match-driver', data, { attempts: 5, backoff: { type: 'exponential', delay: 3000 } });
};
