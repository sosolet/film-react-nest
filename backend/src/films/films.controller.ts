import { Controller, Get, Param } from '@nestjs/common';
import { FilmsService } from './films.service';
import { AllFilmsDto, AllShedulesDto } from './dto/films.dto';

@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Get()
  findAllFilms(): Promise<AllFilmsDto> {
    return this.filmsService.findAllFilms();
  }

  @Get(':id/schedule')
  findSchedule(@Param('id') id: string): Promise<AllShedulesDto> {
    return this.filmsService.findSchedule(id);
  }
}
