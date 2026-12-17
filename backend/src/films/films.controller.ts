import { Controller, Get, Param } from '@nestjs/common';
import { FilmsService } from './films.service';
import { AllFilmsDto, AllSchedulesDto } from './dto/films.dto';

@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Get()
  findAllFilms(): Promise<AllFilmsDto> {
    return this.filmsService.findAllFilms();
  }

  @Get(':id/schedule')
  findSchedule(@Param('id') id: string): Promise<AllSchedulesDto> {
    return this.filmsService.findSchedule(id);
  }
}
