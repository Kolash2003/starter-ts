import { NotFoundError, BadRequestError } from '../../../utils/errors/app.error';
import { calculateDistance, estimateFare } from '../../../common/utils';
import * as rideRepo from '../repository';
import * as driverRepo from '../../drivers/repository';

export const requestRide = async (riderId: string, data: {
    pickupLat: number; pickupLng: number; dropoffLat: number; dropoffLng: number;
    pickupAddress: string; dropoffAddress: string;
}) => {
    const distance = calculateDistance(data.pickupLat, data.pickupLng, data.dropoffLat, data.dropoffLng);
    const estimatedFare = estimateFare(distance);

    const ride = await rideRepo.createRide({
        riderId,
        ...data,
        distance,
        estimatedFare,
    });

    return ride;
};

export const acceptRideRequest = async (driverUserId: string, rideId: string) => {
    const ride = await rideRepo.findRideById(rideId);
    if (!ride) throw new NotFoundError('Ride not found');
    if (ride.status !== 'SEARCHING') throw new BadRequestError('Ride is no longer available');

    const driver = await driverRepo.findDriverByUserId(driverUserId);
    if (!driver) throw new NotFoundError('Driver not found');

    await driverRepo.updateDriverStatus(driver.id, false);
    return rideRepo.acceptRide(rideId, driver.id);
};

export const updateStatus = async (userId: string, rideId: string, status: string) => {
    const ride = await rideRepo.findRideById(rideId);
    if (!ride) throw new NotFoundError('Ride not found');

    const extra: Record<string, any> = {};
    if (status === 'IN_PROGRESS') extra.startedAt = new Date();
    if (status === 'COMPLETED') {
        extra.completedAt = new Date();
        extra.actualFare = ride.estimatedFare;
    }
    if (status === 'CANCELLED') extra.cancelledAt = new Date();

    return rideRepo.updateRideStatus(rideId, status, extra);
};

export const getRideDetails = async (rideId: string) => {
    const ride = await rideRepo.findRideById(rideId);
    if (!ride) throw new NotFoundError('Ride not found');
    return ride;
};

export const getRiderRides = async (riderId: string, page: number, limit: number) => {
    return rideRepo.findRidesByRider(riderId, page, limit);
};

export const getDriverRides = async (driverUserId: string, page: number, limit: number) => {
    const driver = await driverRepo.findDriverByUserId(driverUserId);
    if (!driver) throw new NotFoundError('Driver not found');
    return rideRepo.findRidesByDriver(driver.id, page, limit);
};
