import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly publisher = new Redis({
    host: process.env.REDIS_HOST || 'redis',
    port: Number(process.env.REDIS_PORT || 6379),
  });

  private readonly subscriber = new Redis({
    host: process.env.REDIS_HOST || 'redis',
    port: Number(process.env.REDIS_PORT || 6379),
  });

  async onModuleInit() {
    const result = await this.publisher.ping();

    console.log('Redis接続確認:', result);
  }

  async publish(channel: string, message: string) {
    const count = await this.publisher.publish(channel, message);

    console.log('Publish先:', channel);
    console.log('メッセージ:', message);
    console.log('配信先数:', count);
  }

  async subscribe(channel: string, callback: (message: string) => void) {
    this.subscriber.on('message', (receivedChannel, message) => {
      if (receivedChannel === channel) {
        callback(message);
      }
    });

    await this.subscriber.subscribe(channel);

    console.log('Subscribe開始:', channel);
  }

  async onModuleDestroy() {
    await this.publisher.quit();
    await this.subscriber.quit();
  }
}
