import { NotFoundError } from '../../../utils/errors/app.error';
import * as userRepo from '../repository';

export const getUserProfile = async (userId: string) => {
    const user = await userRepo.findUserById(userId);
    if (!user) throw new NotFoundError('User not found');
    return user;
};

export const updateProfile = async (userId: string, data: { name?: string; profileImageUrl?: string }) => {
    const user = await userRepo.findUserById(userId);
    if (!user) throw new NotFoundError('User not found');
    return userRepo.updateRiderProfile(userId, data);
};

export const listUsers = async (page: number, limit: number) => {
    return userRepo.getAllUsers(page, limit);
};
