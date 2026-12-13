import { Module } from '@nestjs/common';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { AuthModule } from '../auth/auth.module';
import { TodoGateway } from './todo.gateway';
import { RedisModule } from '../redis/redis.module';
import { TodoSubscriberService } from './todo-subscriber.service';

@Module({
  controllers: [TodoController],
  providers: [TodoService, TodoGateway, TodoSubscriberService],
  imports: [TypeOrmModule.forFeature([Todo]), AuthModule, RedisModule],
})
export class TodoModule {}
