import { Injectable } from '@nestjs/common';
import { FilmsRepository } from '../repository/films.repository';
import { AllFilmsDto, AllSchedulesDto } from './dto/films.dto';

@Injectable()
export class FilmsService {
  constructor(private readonly filmsRepository: FilmsRepository) {}

  findAllFilms(): Promise<AllFilmsDto> {
    return this.filmsRepository.findAll();
  }

  findSchedule(id: string): Promise<AllSchedulesDto> {
    return this.filmsRepository.findSchedule(id);
  }
}
