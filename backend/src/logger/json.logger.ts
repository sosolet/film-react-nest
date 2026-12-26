import { Injectable, LoggerService, LogLevel } from '@nestjs/common';
import { serialize } from './serialize';

@Injectable()
export class JsonLogger implements LoggerService {
  formatMessage(level: LogLevel, message: unknown, ...optionalParams: unknown[]) {
    return JSON.stringify({ level, message, optionalParams }, (_key, value) =>
      value instanceof Error ? JSON.parse(serialize(value)) : value,
    );
  }

  log(message: unknown, ...optionalParams: unknown[]) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: unknown, ...optionalParams: unknown[]) {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }

  warn(message: unknown, ...optionalParams: unknown[]) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  debug(message: unknown, ...optionalParams: unknown[]) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }

  verbose(message: unknown, ...optionalParams: unknown[]) {
    console.info(this.formatMessage('verbose', message, ...optionalParams));
  }

  fatal(message: unknown, ...optionalParams: unknown[]) {
    console.error(this.formatMessage('fatal', message, ...optionalParams));
  }
}
