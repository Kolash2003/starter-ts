import nodemailer from 'nodemailer';
import { env } from './index';

export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: env.GMAIL_USER,
        pass: env.GMAIL_PASS,
    },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
    return transporter.sendMail({
        from: env.GMAIL_USER,
        to,
        subject,
        html,
    });
};
