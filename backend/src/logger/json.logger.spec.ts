import { JsonLogger } from './json.logger';

describe('JsonLogger', () => {
  const logger = new JsonLogger();

  afterEach(() => jest.restoreAllMocks());

  it('форматирует запись в JSON', () => {
    expect(JSON.parse(logger.formatMessage('log', 'привет', 'App'))).toEqual({
      level: 'log',
      message: 'привет',
      optionalParams: ['App'],
    });
  });

  it('не теряет поля Error', () => {
    const result = logger.formatMessage('error', new Error('boom'));
    expect(JSON.parse(result).message.message).toBe('boom');
  });

  it.each([
    ['log', 'log'],
    ['error', 'error'],
    ['warn', 'warn'],
    ['debug', 'debug'],
    ['verbose', 'info'],
    ['fatal', 'error'],
  ] as const)('%s пишет в console.%s', (level, method) => {
    const spy = jest.spyOn(console, method).mockImplementation(() => {});
    logger[level]('msg', 'Ctx');
    expect(spy).toHaveBeenCalledWith(logger.formatMessage(level, 'msg', 'Ctx'));
  });
});
