import { Worker, Job } from 'bullmq';
import { redisClient } from '../config/redis.config';
import { QUEUE_NAMES } from '../common/constants';
import { uploadToS3 } from '../config/s3.config';
import { updateRiderImage, updateDriverImage } from '../modules/media/repository';
import logger from '../config/logger.config';
import fs from 'fs';
import path from 'path';

const mediaWorker = new Worker(
    QUEUE_NAMES.MEDIA_PROCESS,
    async (job: Job) => {
        const { filePath, userId, role, type } = job.data;
        const ext = path.extname(filePath);
        const key = `${type}/${userId}/${Date.now()}${ext}`;

        const fileBuffer = fs.readFileSync(filePath);
        const url = await uploadToS3(key, fileBuffer, `image/${ext.slice(1)}`);

        if (role === 'RIDER') {
            await updateRiderImage(userId, url);
        } else {
            await updateDriverImage(userId, url);
        }

        fs.unlinkSync(filePath);
        logger.info(`Media processed for user ${userId}`);
    },
    { connection: redisClient }
);

mediaWorker.on('failed', (job, err) => {
    logger.error(`Media job ${job?.id} failed: ${err.message}`);
});

mediaWorker.on('completed', (job) => {
    logger.info(`Media job ${job.id} completed`);
});

export default mediaWorker;
