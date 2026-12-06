import { kafka } from '../config/kafka.config';
import { KAFKA_TOPICS } from '../common/constants';
import logger from '../config/logger.config';

export const produceEvent = async (topic: string, key: string, value: any) => {
    const producer = kafka.producer();
    await producer.connect();
    await producer.send({
        topic,
        messages: [{ key, value: JSON.stringify(value) }],
    });
    await producer.disconnect();
    logger.info(`Event produced on topic ${topic}`);
};

export const consumeEvents = async () => {
    const consumer = kafka.consumer({ groupId: 'ride-booking-group' });
    await consumer.connect();

    const topics = Object.values(KAFKA_TOPICS);
    for (const topic of topics) {
        await consumer.subscribe({ topic, fromBeginning: false });
    }

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            logger.info(`Received message on ${topic}/${partition}: ${message.value?.toString()}`);
        },
    });

    return consumer;
};
