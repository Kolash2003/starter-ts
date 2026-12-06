import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse } from '../../../common/utils';
import * as authService from '../service';

export const registerHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, phone, password, role } = req.body;
        const result = await authService.register(email, phone, password, role);
        successResponse(res, result, 201, 'Registration successful');
    } catch (err) { next(err); }
};

export const verifyOtpHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { phone, otp } = req.body;
        const result = await authService.verifyOtp(phone, otp);
        successResponse(res, result, 200, 'OTP verified');
    } catch (err) { next(err); }
};

export const loginHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        successResponse(res, result, 200, 'Login successful');
    } catch (err) { next(err); }
};

export const refreshTokenHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refreshToken } = req.body;
        const result = await authService.refreshAccessToken(refreshToken);
        successResponse(res, result, 200, 'Token refreshed');
    } catch (err) { next(err); }
};

export const logoutHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.logout(req.user!.userId);
        successResponse(res, result, 200, 'Logout successful');
    } catch (err) { next(err); }
};
