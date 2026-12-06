import { Kafka, Producer, Consumer } from 'kafkajs';
import { env } from './index';

export const kafka = new Kafka({
    brokers: env.KAFKA_BROKERS,
});

let producer: Producer | null = null;
let consumer: Consumer | null = null;

export const kafkaProducer = (): Producer => {
    if (!producer) {
        producer = kafka.producer();
    }
    return producer;
};

export const kafkaConsumer = (): Consumer => {
    if (!consumer) {
        consumer = kafka.consumer({ groupId: 'ride-booking-group' });
    }
    return consumer;
};
