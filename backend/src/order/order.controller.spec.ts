import { ConflictException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';

describe('OrderController', () => {
  let controller: OrderController;
  const service = { create: jest.fn() };
  const order = {
    email: 'test@test.ru',
    phone: '+79991112233',
    tickets: [
      {
        film: 'film',
        session: 'session',
        daytime: '2024-06-28T10:00:53+03:00',
        row: 1,
        seat: 2,
        price: 350,
      },
    ],
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: service }],
    }).compile();
    controller = moduleRef.get(OrderController);
  });

  it('передаёт заказ в сервис и возвращает результат', async () => {
    const result = { total: 1, items: [{ ...order.tickets[0], id: 'id' }] };
    service.create.mockResolvedValue(result);
    await expect(controller.create(order)).resolves.toBe(result);
    expect(service.create).toHaveBeenCalledWith(order);
  });

  it('пробрасывает ошибку занятого места', async () => {
    service.create.mockRejectedValue(new ConflictException());
    await expect(controller.create(order)).rejects.toThrow(ConflictException);
  });
});
