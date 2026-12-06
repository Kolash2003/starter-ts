import { sendSms } from '../../../config/twilio.config';
import { sendEmail } from '../../../config/email.config';
import { prisma } from '../../../config/prisma.config';
import * as notifRepo from '../repository';

export const sendNotification = async (userId: string, type: string, title: string, body: string) => {
    const notif = await notifRepo.createNotification({ userId, type, title, body, status: 'PENDING' });

    try {
        if (type === 'SMS') {
            const user = await prisma.user.findUnique({ where: { id: userId } });
            if (user) await sendSms(user.phone, `${title}: ${body}`);
        } else if (type === 'EMAIL') {
            const user = await prisma.user.findUnique({ where: { id: userId } });
            if (user) await sendEmail(user.email, title, body);
        }
        await notifRepo.updateNotificationStatus(notif.id, 'SENT');
    } catch {
        await notifRepo.updateNotificationStatus(notif.id, 'FAILED');
    }

    return notif;
};

export const getUserNotifications = async (userId: string, page: number, limit: number) => {
    return notifRepo.findNotificationsByUser(userId, page, limit);
};
