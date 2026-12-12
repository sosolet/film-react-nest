import { ConflictException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { FilmsRepository } from '../repository/films.repository';
import { OrderDto, ResOrderDto, TicketWithIdDto } from './dto/order.dto';

@Injectable()
export class OrderService {
  constructor(private readonly filmsRepository: FilmsRepository) {}

  async create(order: OrderDto): Promise<ResOrderDto> {
    const items: TicketWithIdDto[] = [];

    for (const ticket of order.tickets) {
      const place = `${ticket.row}:${ticket.seat}`;
      const ok = await this.filmsRepository.takeSeat(
        ticket.film,
        ticket.session,
        place,
      );
      if (!ok) {
        throw new ConflictException(`Место ${place} уже занято`);
      }
      items.push({ ...ticket, id: randomUUID() });
    }

    return { total: items.length, items };
  }
}
