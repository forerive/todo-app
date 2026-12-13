import { Test, TestingModule } from '@nestjs/testing';
import { TodoSubscriberService } from './todo-subscriber.service';

describe('TodoSubscriberService', () => {
  let service: TodoSubscriberService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TodoSubscriberService],
    }).compile();

    service = module.get<TodoSubscriberService>(TodoSubscriberService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
