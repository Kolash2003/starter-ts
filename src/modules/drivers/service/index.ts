import { NotFoundError } from '../../../utils/errors/app.error';
import { calculateDistance } from '../../../common/utils';
import * as driverRepo from '../repository';

export const registerDriver = async (userId: string, data: {
    name: string; licenseNumber: string; vehicleType: string;
    vehicleNumber: string; vehicleColor: string; vehicleModel: string;
}) => {
    return driverRepo.createDriver(userId, data);
};

export const getDriverProfile = async (userId: string) => {
    const driver = await driverRepo.findDriverByUserId(userId);
    if (!driver) throw new NotFoundError('Driver profile not found');
    return driver;
};

export const updateLocation = async (userId: string, lat: number, lng: number) => {
    const driver = await driverRepo.findDriverByUserId(userId);
    if (!driver) throw new NotFoundError('Driver not found');
    return driverRepo.updateDriverLocation(driver.id, lat, lng);
};

export const updateOnlineStatus = async (userId: string, isOnline: boolean) => {
    const driver = await driverRepo.findDriverByUserId(userId);
    if (!driver) throw new NotFoundError('Driver not found');
    return driverRepo.updateDriverStatus(driver.id, isOnline);
};

export const getNearbyDrivers = async (lat: number, lng: number, radiusKm: number = 5) => {
    const drivers = await driverRepo.findNearbyDrivers(lat, lng, radiusKm);
    return drivers.map((d) => ({
        driverId: d.id,
        name: d.name,
        lat: d.currentLat!,
        lng: d.currentLng!,
        distance: calculateDistance(lat, lng, d.currentLat!, d.currentLng!),
        vehicleType: d.vehicleType,
        rating: d.rating,
    })).sort((a, b) => a.distance - b.distance);
};
