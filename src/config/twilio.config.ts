import Twilio from 'twilio';
import { env } from './index';

export const twilioClient = Twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);

export const sendSms = async (to: string, body: string) => {
    return twilioClient.messages.create({
        to,
        body,
        from: env.TWILIO_PHONE,
    });
};
