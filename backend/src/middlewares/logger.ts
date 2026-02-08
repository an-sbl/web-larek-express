import winston from 'winston';
import expressWinston from 'express-winston';

export const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({ filename: 'request.log' }),
  ],
  format: winston.format.json(),
  msg: 'HTTP {{req.method}} {{req.url}}',
  expressFormat: false,
  ignoreRoute(req, _res) {
    return req.url.startsWith('/images') || req.url.startsWith('/public');
  },
});

// логгер ошибок
export const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({ filename: 'error.log' }),
  ],
  format: winston.format.json(),
  msg: 'Error: {{err.message}}',
});
