export const ROLES = {
    RIDER: 'RIDER',
    DRIVER: 'DRIVER',
    ADMIN: 'ADMIN',
    SUPPORT: 'SUPPORT',
} as const;

export const RIDE_STATUS = {
    PENDING: 'PENDING',
    SEARCHING: 'SEARCHING',
    ACCEPTED: 'ACCEPTED',
    DRIVER_ARRIVING: 'DRIVER_ARRIVING',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED',
} as const;

export const PAYMENT_STATUS = {
    PENDING: 'PENDING',
    SUCCESS: 'SUCCESS',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED',
} as const;

export const DRIVER_STATUS = {
    AVAILABLE: 'AVAILABLE',
    BUSY: 'BUSY',
    OFFLINE: 'OFFLINE',
} as const;

export const KAFKA_TOPICS = {
    RIDE_CREATED: 'ride.created',
    RIDE_ACCEPTED: 'ride.accepted',
    RIDE_COMPLETED: 'ride.completed',
    RIDE_CANCELLED: 'ride.cancelled',
    DRIVER_LOCATION: 'driver.location',
    PAYMENT_COMPLETED: 'payment.completed',
} as const;

export const QUEUE_NAMES = {
    MEDIA_PROCESS: 'media-process',
    NOTIFICATION: 'notification',
    RIDE_MATCHING: 'ride-matching',
} as const;

export const RATE_LIMITS = {
    DEFAULT: { points: 100, duration: 60 },
    AUTH: { points: 10, duration: 60 },
    API: { points: 50, duration: 60 },
} as const;
