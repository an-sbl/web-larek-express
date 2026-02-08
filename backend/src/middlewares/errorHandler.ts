import { Error as MongooseError } from 'mongoose';
import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';
import NotFoundError from '../errors/not-found-error';

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (isCelebrateError(err)) {
    const errorBody = err.details.get('body') || err.details.get('params') || err.details.get('query');
    const message = errorBody?.details.map((detail) => detail.message).join(', ') || 'Ошибка валидации';
    return res.status(400).json({ message });
  }

  if (err instanceof BadRequestError
      || err instanceof ConflictError
      || err instanceof NotFoundError) {
    return res.status((err as any).statusCode).json({
      message: err.message,
    });
  }
  if (err instanceof MongooseError.ValidationError) {
    return next(new BadRequestError(err.message));
  }
  if (err instanceof Error && err.message.includes('E11000')) {
    return res.status(409).json({
      message: 'Ошибка валидации данных при создании товара',
    });
  }

  return res.status(500).json({
    message: 'Внутренняя ошибка сервера',
  });
};
export default errorHandler;
