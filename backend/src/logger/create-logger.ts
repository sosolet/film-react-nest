import { LoggerService } from '@nestjs/common';
import { DevLogger } from './dev.logger';
import { JsonLogger } from './json.logger';
import { TskvLogger } from './tskv.logger';

export function createLogger(format = 'dev'): LoggerService {
  switch (format) {
    case 'json':
      return new JsonLogger();
    case 'tskv':
      return new TskvLogger();
    case 'dev':
      return new DevLogger();
    default:
      throw new Error(`Неизвестный LOG_FORMAT: ${format}`);
  }
}
