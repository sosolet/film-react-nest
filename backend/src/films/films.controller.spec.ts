import { Test } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';

describe('FilmsController', () => {
  let controller: FilmsController;
  const service = { findAllFilms: jest.fn(), findSchedule: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [{ provide: FilmsService, useValue: service }],
    }).compile();
    controller = moduleRef.get(FilmsController);
  });

  it('возвращает список фильмов', async () => {
    const result = { total: 0, items: [] };
    service.findAllFilms.mockResolvedValue(result);
    await expect(controller.findAllFilms()).resolves.toBe(result);
  });

  it('передаёт id фильма в сервис расписания', async () => {
    const result = { total: 0, items: [] };
    service.findSchedule.mockResolvedValue(result);
    await expect(controller.findSchedule('film-id')).resolves.toBe(result);
    expect(service.findSchedule).toHaveBeenCalledWith('film-id');
  });
});
