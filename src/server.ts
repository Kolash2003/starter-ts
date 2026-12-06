import express from 'express';
import fs from 'fs';
import { env } from './config';
import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';
import { appErrorHandler, genericErrorHandler } from './middlewares/error.middleware';
import logger from './config/logger.config';
import { attachCorrelationIdMiddleware } from './middlewares/correlation.middleware';

const app = express();

if (!fs.existsSync('/tmp/uploads')) {
    fs.mkdirSync('/tmp/uploads', { recursive: true });
}

app.use(express.json());
app.use(attachCorrelationIdMiddleware);
app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);
app.use(appErrorHandler);
app.use(genericErrorHandler);

app.listen(env.PORT, () => {
    logger.info(`Server is running on http://localhost:${env.PORT}`);
    logger.info(`Press Ctrl+C to stop the server.`);
});

import './workers/media.worker';
import './workers/notification.worker';
import { consumeEvents } from './events';
consumeEvents().catch((err) => logger.error('Kafka consumer error:', err));
