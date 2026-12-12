import { Injectable, NotFoundException } from '@nestjs/common';
import Film, { IFilm, ISchedule } from '../films/schemas/film.schema';
import {
  AllFilmsDto,
  AllShedulesDto,
  FilmDto,
  SheduleDto,
} from '../films/dto/films.dto';

@Injectable()
export class FilmsRepository {
  private toFilmDto(film: IFilm): FilmDto {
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

  private toSheduleDto(schedule: ISchedule): SheduleDto {
    return {
      id: schedule.id,
      daytime: schedule.daytime,
      hall: String(schedule.hall),
      rows: schedule.rows,
      seats: schedule.seats,
      price: schedule.price,
      taken: schedule.taken,
    };
  }

  async findAll(): Promise<AllFilmsDto> {
    const films = await Film.find().lean();
    return {
      total: films.length,
      items: films.map((film) => this.toFilmDto(film)),
    };
  }

  async findSchedule(id: string): Promise<AllShedulesDto> {
    const film = await Film.findOne({ id }).lean();
    if (!film) {
      throw new NotFoundException(`Фильм ${id} не найден`);
    }
    const items = film.schedule.map((s) => this.toSheduleDto(s));
    return { total: items.length, items };
  }

  async takeSeat(
    filmId: string,
    sessionId: string,
    place: string,
  ): Promise<boolean> {
    const result = await Film.updateOne(
      {
        id: filmId,
        schedule: { $elemMatch: { id: sessionId, taken: { $ne: place } } },
      },
      { $push: { 'schedule.$.taken': place } },
    );
    return result.modifiedCount === 1;
  }
}
