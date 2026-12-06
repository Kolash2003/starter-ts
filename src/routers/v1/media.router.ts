import express from 'express';
import { uploadMediaHandler } from '../../modules/media/controller';
import { authMiddleware } from '../../middlewares/auth.middleware';
import { upload } from '../../middlewares/upload.middleware';

const mediaRouter = express.Router();

mediaRouter.post('/upload', authMiddleware, upload.single('file'), uploadMediaHandler);

export default mediaRouter;
