export class FilmDto {
  id: string;
  rating: number;
  director: string;
  tags: string[];
  title: string;
  about: string;
  description: string;
  image: string;
  cover: string;
}

export class SheduleDto {
  id: string;
  daytime: string;
  hall: string;
  rows: number;
  seats: number;
  price: number;
  taken: string[];
}

export class AllFilmsDto {
  total: number;
  items: FilmDto[];
}

export class AllShedulesDto {
  total: number;
  items: SheduleDto[];
}
