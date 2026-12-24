import { Injectable, LoggerService, LogLevel } from '@nestjs/common';
import { serialize } from './serialize';

@Injectable()
export class JsonLogger implements LoggerService {
  formatMessage(level: LogLevel, message: any, ...optionalParams: any[]) {
    return JSON.stringify({ level, message, optionalParams }, (_key, value) =>
      value instanceof Error ? JSON.parse(serialize(value)) : value,
    );
  }

  log(message: any, ...optionalParams: any[]) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: any, ...optionalParams: any[]) {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }

  warn(message: any, ...optionalParams: any[]) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  debug(message: any, ...optionalParams: any[]) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }

  verbose(message: any, ...optionalParams: any[]) {
    console.info(this.formatMessage('verbose', message, ...optionalParams));
  }

  fatal(message: any, ...optionalParams: any[]) {
    console.error(this.formatMessage('fatal', message, ...optionalParams));
  }
}
