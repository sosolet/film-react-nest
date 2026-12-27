import { TskvLogger } from './tskv.logger';

describe('TskvLogger', () => {
  const logger = new TskvLogger();

  afterEach(() => jest.restoreAllMocks());

  it('разделяет пары ключ=значение табуляцией', () => {
    expect(logger.formatMessage('log', 'start', 'App')).toBe(
      'level=log\tmessage=start\toptionalParams=["App"]',
    );
  });

  it('экранирует табуляцию, перенос строки и обратный слэш', () => {
    expect(logger.formatMessage('warn', 'a\tb\nc\\d')).toBe(
      'level=warn\tmessage=a\\tb\\nc\\\\d',
    );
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
    logger[level]('msg');
    expect(spy).toHaveBeenCalledWith(`level=${level}\tmessage=msg`);
  });
});
