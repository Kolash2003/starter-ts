import express from 'express';
import { registerHandler, verifyOtpHandler, loginHandler, refreshTokenHandler, logoutHandler } from '../../modules/auth/controller';
import { registerSchema, loginSchema, verifyOtpSchema, refreshTokenSchema } from '../../modules/auth/validators';
import { validateRequestBody } from '../../validators';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { rateLimitMiddleware } from '../../middlewares/rateLimit.middleware';

const authRouter = express.Router();

authRouter.post('/register', rateLimitMiddleware(10, 60), validateRequestBody(registerSchema), registerHandler);
authRouter.post('/verify-otp', validateRequestBody(verifyOtpSchema), verifyOtpHandler);
authRouter.post('/login', rateLimitMiddleware(10, 60), validateRequestBody(loginSchema), loginHandler);
authRouter.post('/refresh-token', validateRequestBody(refreshTokenSchema), refreshTokenHandler);
authRouter.post('/logout', authMiddleware, logoutHandler);

export default authRouter;
