import { Request } from 'express';

export interface JwtPayload {
    userId: string;
    role: string;
    email: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}

export interface AuthenticatedRequest extends Request {
    user: JwtPayload;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface RideFareEstimate {
    distance: number;
    estimatedFare: number;
    duration: number;
}

export interface NearbyDriver {
    driverId: string;
    name: string;
    lat: number;
    lng: number;
    distance: number;
    vehicleType: string;
    rating: number;
}
