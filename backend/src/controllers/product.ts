import { Request, Response, NextFunction } from 'express';
import product from '../models/product';
import ConflictError from '../errors/conflict-error';

export const getProducts = (_req: Request, res: Response, next: NextFunction) => product.find({})
  .then((products) => res.status(200).send({
    items: products,
    total: products.length,
  }))
  .catch((error) => next(error));
export const createProduct = (req: Request, res: Response, next: NextFunction) => {
  const {
    description, image, title, category, price,
  } = req.body;

  return product.create({
    description, image, title, category, price,
  })
    .then((product) => res.status(201).send({ data: product }))
    .catch((error) => {
      if (error.code === 11000) {
        return next(new ConflictError('Ошибка валидации данных при создании товара'));
      }
      return next(error);
    });
};
