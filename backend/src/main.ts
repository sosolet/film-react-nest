import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { createLogger } from './logger/create-logger';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);
  app.useLogger(createLogger(config.get<string>('LOG_FORMAT')));
  app.setGlobalPrefix('api/afisha');
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.enableCors();
  await app.listen(config.get<number>('PORT', 3000));
}
bootstrap();
