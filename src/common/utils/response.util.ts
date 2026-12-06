import { Response } from 'express';
import { PaginatedResponse } from '../types';

export function successResponse<T>(
    res: Response,
    data: T,
    statusCode: number = 200,
    message: string = 'Success'
): void {
    res.status(statusCode).json({
        success: true,
        message,
        data,
    });
}

export function paginatedResponse<T>(
    res: Response,
    data: T[],
    page: number,
    limit: number,
    total: number
): void {
    const response: PaginatedResponse<T> = {
        data,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
    };

    res.status(200).json({
        success: true,
        message: 'Success',
        ...response,
    });
}
