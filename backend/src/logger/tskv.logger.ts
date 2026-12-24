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

  formatMessage(level: LogLevel, message: any, ...optionalParams: any[]) {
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
