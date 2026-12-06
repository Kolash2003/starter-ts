import Razorpay from 'razorpay';
import { env } from './index';

export const razorpayClient = new Razorpay({
    key_id: env.RAZORPAY_KEY_ID,
    key_secret: env.RAZORPAY_KEY_SECRET,
});
