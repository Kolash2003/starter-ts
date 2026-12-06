import * as adminRepo from '../repository';

export const listUsers = async (page: number, limit: number) => {
    return adminRepo.getAllUsersAdmin(page, limit);
};

export const updateUser = async (userId: string, data: { role?: string; isVerified?: boolean }) => {
    const user = await adminRepo.updateUserByAdmin(userId, data);
    return user;
};

export const deleteUser = async (userId: string) => {
    await adminRepo.deleteUserByAdmin(userId);
    return { message: 'User deleted' };
};

export const getStats = async () => {
    return adminRepo.getDashboardStats();
};

export const listRides = async (page: number, limit: number) => {
    return adminRepo.getAllRidesAdmin(page, limit);
};
