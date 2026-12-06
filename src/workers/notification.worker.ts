import { Worker, Job } from 'bullmq';
import { redisClient } from '../config/redis.config';
import { QUEUE_NAMES } from '../common/constants';
import { sendSms } from '../config/twilio.config';
import { sendEmail } from '../config/email.config';
import { prisma } from '../config/prisma.config';
import logger from '../config/logger.config';

const notificationWorker = new Worker(
    QUEUE_NAMES.NOTIFICATION,
    async (job: Job) => {
        const { userId, type, title, body } = job.data;
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw new Error('User not found');

        if (type === 'SMS') {
            await sendSms(user.phone, `${title}: ${body}`);
        } else if (type === 'EMAIL') {
            await sendEmail(user.email, title, body);
        }

        await prisma.notification.create({
            data: { userId, type: type as any, title, body, status: 'SENT' },
        });

        logger.info(`Notification sent to user ${userId}`);
    },
    { connection: redisClient }
);

notificationWorker.on('failed', (job, err) => {
    logger.error(`Notification job ${job?.id} failed: ${err.message}`);
});

notificationWorker.on('completed', (job) => {
    logger.info(`Notification job ${job.id} completed`);
});

export default notificationWorker;
