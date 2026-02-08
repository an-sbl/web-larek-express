import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { total, items } = req.body;

  const products = await product.find({ _id: { $in: items } });

  if (products.length !== items.length) {
    return next(new BadRequestError('Некоторые товары не были найдены, заказ не совершен'));
  }

  const unavailableProducts = products.filter((p) => p.price === null);
  if (unavailableProducts.length > 0) {
    return next(new BadRequestError('Некоторые товары недоступны для заказа, заказ не совершен'));
  }

  const calculatedTotal = products.reduce((sum, p) => sum + (Number(p.price) || 0), 0);

  if (calculatedTotal !== total) {
    return next(new BadRequestError('Сумма заказа неверна'));
  }

  try {
    const orderId = faker.string.uuid();
    return res.status(201).send({
      id: orderId,
      total,
    });
  } catch (error) {
    return next(error);
  }
};
export default createOrder;
