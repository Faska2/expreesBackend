export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const isProd = process.env.NODE_ENV === 'production';

function shouldLog(level: LogLevel) {
  if (!isProd) return true;
  return level === 'warn' || level === 'error';
}

export const logger = {
  debug(message: string, meta?: unknown) {
    if (!shouldLog('debug')) return;
    if (meta === undefined) console.debug(message);
    else console.debug(message, meta);
  },
  info(message: string, meta?: unknown) {
    if (!shouldLog('info')) return;
    if (meta === undefined) console.info(message);
    else console.info(message, meta);
  },
  warn(message: string, meta?: unknown) {
    if (!shouldLog('warn')) return;
    if (meta === undefined) console.warn(message);
    else console.warn(message, meta);
  },
  error(message: string, meta?: unknown) {
    if (!shouldLog('error')) return;
    if (meta === undefined) console.error(message);
    else console.error(message, meta);
  }
};
