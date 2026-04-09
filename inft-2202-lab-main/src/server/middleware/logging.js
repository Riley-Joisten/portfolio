import logger from '../utils/logger.js';

export const loggingMiddleware = (req, res, next) => {
  const { method, path } = req;
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`${method} ${path} ${res.statusCode} ${duration}ms`);
  });

  next();
};