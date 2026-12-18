import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { isUUID } from 'class-validator';
import { Repository } from 'typeorm';
import { Film } from '../films/entities/film.entity';
import { Schedule } from '../films/entities/schedule.entity';
import {
  AllFilmsDto,
  AllSchedulesDto,
  FilmDto,
  ScheduleDto,
} from '../films/dto/films.dto';

@Injectable()
export class FilmsRepository {
  constructor(
    @InjectRepository(Film)
    private readonly films: Repository<Film>,
    @InjectRepository(Schedule)
    private readonly schedules: Repository<Schedule>,
  ) {}

  private toFilmDto(film: Film): FilmDto {
    return {
      id: film.id,
      rating: film.rating,
      director: film.director,
      tags: film.tags,
      title: film.title,
      about: film.about,
      description: film.description,
      image: film.image,
      cover: film.cover,
    };
  }

  private toScheduleDto(schedule: Schedule): ScheduleDto {
    return {
      id: schedule.id,
      daytime: schedule.daytime,
      hall: schedule.hall,
      rows: schedule.rows,
      seats: schedule.seats,
      price: schedule.price,
      taken: schedule.taken,
    };
  }

  async findAll(): Promise<AllFilmsDto> {
    const films = await this.films.find();
    return {
      total: films.length,
      items: films.map((film) => this.toFilmDto(film)),
    };
  }

  async findSchedule(id: string): Promise<AllSchedulesDto> {
    const film = isUUID(id)
      ? await this.films.findOne({
          where: { id },
          relations: { schedule: true },
          order: { schedule: { daytime: 'ASC' } },
        })
      : null;
    if (!film) {
      throw new NotFoundException(`Фильм ${id} не найден`);
    }
    const items = film.schedule.map((s) => this.toScheduleDto(s));
    return { total: items.length, items };
  }

  async takeSeat(
    filmId: string,
    sessionId: string,
    place: string,
  ): Promise<boolean> {
    if (!isUUID(filmId) || !isUUID(sessionId)) {
      return false;
    }
    return this.schedules.manager.transaction(async (manager) => {
      const schedule = await manager.findOne(Schedule, {
        where: { id: sessionId, filmId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!schedule || schedule.taken.includes(place)) {
        return false;
      }
      schedule.taken.push(place);
      await manager.save(schedule);
      return true;
    });
  }
}
