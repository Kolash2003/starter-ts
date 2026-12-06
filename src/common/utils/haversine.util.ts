import { env } from '../../config';

const EARTH_RADIUS_KM = 6371;

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return EARTH_RADIUS_KM * c;
}

export function estimateFare(distanceInKm: number): number {
    return env.FARE_BASE + env.FARE_PER_KM * distanceInKm;
}

export function getBoundingBox(
    lat: number,
    lng: number,
    radiusKm: number
): { minLat: number; maxLat: number; minLng: number; maxLng: number } {
    const latDelta = radiusKm / 111.32;
    const lngDelta = radiusKm / (111.32 * Math.cos(toRad(lat)));

    return {
        minLat: lat - latDelta,
        maxLat: lat + latDelta,
        minLng: lng - lngDelta,
        maxLng: lng + lngDelta,
    };
}

function toRad(deg: number): number {
    return deg * (Math.PI / 180);
}
