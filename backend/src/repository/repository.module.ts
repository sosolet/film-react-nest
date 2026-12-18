import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfig } from '../app.config.provider';
import { Film } from '../films/entities/film.entity';
import { Schedule } from '../films/entities/schedule.entity';
import { FilmsRepository } from './films.repository';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: ['CONFIG'],
      useFactory: ({ database }: AppConfig) => {
        if (database.driver !== 'postgres') {
          throw new Error(
            `Неподдерживаемый DATABASE_DRIVER: ${database.driver}`,
          );
        }
        const url = new URL(database.url);
        return {
          type: database.driver,
          host: url.hostname,
          port: Number(url.port || 5432),
          database: url.pathname.slice(1),
          username: database.username,
          password: database.password,
          entities: [Film, Schedule],
          synchronize: false,
        };
      },
    }),
    TypeOrmModule.forFeature([Film, Schedule]),
  ],
  providers: [FilmsRepository],
  exports: [FilmsRepository],
})
export class RepositoryModule {}
