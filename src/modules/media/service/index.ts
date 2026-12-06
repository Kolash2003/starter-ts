import { Queue } from 'bullmq';
import { redisClient } from '../../../config/redis.config';
import { QUEUE_NAMES } from '../../../common/constants';

export const mediaQueue = new Queue(QUEUE_NAMES.MEDIA_PROCESS, { connection: redisClient });

export const addMediaJob = async (data: { filePath: string; userId: string; role: string; type: string }) => {
    return mediaQueue.add('process-media', data, { attempts: 3, backoff: { type: 'exponential', delay: 2000 } });
};
