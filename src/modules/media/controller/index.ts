import { NextFunction, Response } from 'express';
import { Request } from 'express';
import { successResponse } from '../../../common/utils';
import * as mediaService from '../service';

export const uploadMediaHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const file = req.file;
        if (!file) {
            res.status(400).json({ success: false, message: 'No file uploaded' });
            return;
        }

        await mediaService.addMediaJob({
            filePath: file.path,
            userId: req.user!.userId,
            role: req.user!.role,
            type: (req.body.type as string) || 'profile',
        });

        successResponse(res, { message: 'Media upload queued for processing' }, 202, 'Processing started');
    } catch (err) { next(err); }
};
