import { Injectable, LoggerService, LogLevel } from '@nestjs/common';
import { serialize } from './serialize';

const ESCAPES: Record<string, string> = {
  '\\': '\\\\',
  '\t': '\\t',
  '\n': '\\n',
  '\r': '\\r',
};

@Injectable()
export class TskvLogger implements LoggerService {
  private escape(value: unknown): string {
    return serialize(value).replace(/[\\\t\n\r]/g, (char) => ESCAPES[char]);
  }

  formatMessage(level: LogLevel, message: unknown, ...optionalParams: unknown[]) {
    const fields: [string, unknown][] = [
      ['level', level],
      ['message', message],
    ];
    if (optionalParams.length) {
      fields.push(['optionalParams', optionalParams]);
    }
    return fields
      .map(([key, value]) => `${key}=${this.escape(value)}`)
      .join('\t');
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
