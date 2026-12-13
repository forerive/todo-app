import { Injectable, OnModuleInit } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { TodoGateway } from './todo.gateway';

@Injectable()
export class TodoSubscriberService implements OnModuleInit {
  constructor(
    private readonly redisService: RedisService,
    private readonly todoGateway: TodoGateway,
  ) {}

  async onModuleInit() {
    await this.redisService.subscribe('todoChanged', (message) => {
      try {
        const data = JSON.parse(message);

        if (!Number.isInteger(data?.userId)) {
          return;
        }

        console.log('Redisから通知を受信:', data);

        this.todoGateway.notifyTodoChanged(data.userId);
      } catch (error) {
        console.error('Redis通知処理エラー:', error);
      }
    });
  }
}
