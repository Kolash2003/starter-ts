import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../../../config';
import { sendSms } from '../../../config/twilio.config';
import { ConflictError, UnauthorizedError, BadRequestError } from '../../../utils/errors/app.error';
import * as authRepo from '../repository';

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const generateTokens = (userId: string, email: string, role: string) => {
    const accessToken = jwt.sign({ userId, email, role }, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_EXPIRY as string & { __brand: 'StringValue' } } as any);
    const refreshToken = jwt.sign({ userId, email, role }, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRY as string & { __brand: 'StringValue' } } as any);
    return { accessToken, refreshToken };
};

export const register = async (email: string, phone: string, password: string, role: string) => {
    const existingEmail = await authRepo.findUserByEmail(email);
    if (existingEmail) throw new ConflictError('Email already registered');

    const existingPhone = await authRepo.findUserByPhone(phone);
    if (existingPhone) throw new ConflictError('Phone already registered');

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await authRepo.createUser({ email, phone, password: hashedPassword, role });

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await authRepo.createOtp(phone, otp, expiresAt);

    await sendSms(phone, `Your verification OTP is: ${otp}`);

    return { userId: user.id, message: 'User registered. Verify OTP.' };
};

export const verifyOtp = async (phone: string, otp: string) => {
    const record = await authRepo.findValidOtp(phone, otp);
    if (!record) throw new BadRequestError('Invalid or expired OTP');

    await authRepo.markOtpVerified(record.id);
    const user = await authRepo.findUserByPhone(phone);
    if (user) await authRepo.updateUser(user.id, { isVerified: true });

    return { message: 'Phone verified successfully' };
};

export const login = async (email: string, password: string) => {
    const user = await authRepo.findUserByEmail(email);
    if (!user) throw new UnauthorizedError('Invalid credentials');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedError('Invalid credentials');

    const { accessToken, refreshToken } = generateTokens(user.id, user.email, user.role);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await authRepo.saveRefreshToken(user.id, refreshToken, expiresAt);

    return { accessToken, refreshToken, user: { id: user.id, email: user.email, role: user.role } };
};

export const refreshAccessToken = async (refreshToken: string) => {
    const stored = await authRepo.findRefreshToken(refreshToken);
    if (!stored || stored.expiresAt < new Date()) {
        if (stored) await authRepo.deleteRefreshToken(stored.id);
        throw new UnauthorizedError('Invalid or expired refresh token');
    }

    let decoded: any;
    try {
        decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
    } catch {
        await authRepo.deleteRefreshToken(stored.id);
        throw new UnauthorizedError('Invalid refresh token');
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(decoded.userId, decoded.email, decoded.role);
    await authRepo.deleteRefreshToken(stored.id);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await authRepo.saveRefreshToken(decoded.userId, newRefreshToken, expiresAt);

    return { accessToken, refreshToken: newRefreshToken };
};

export const logout = async (userId: string) => {
    await authRepo.deleteUserRefreshTokens(userId);
    return { message: 'Logged out successfully' };
};
