import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import cors from 'cors';
import productRoutes from './routes/product';
import orderRoutes from './routes/order';
import errorHandler from './middlewares/errorHandler';
import NotFoundError from './errors/not-found-error';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();

mongoose.connect('mongodb://localhost:27017/weblarek');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/images', express.static('public/images'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(cors());

app.use(requestLogger);

app.use('/product', productRoutes);
app.use('/order', orderRoutes);

app.use('*', (_req, _res, next) => {
  next(new NotFoundError('Маршрут не найден'));
});

app.use(errorLogger);

app.use(errorHandler);

app.listen(3000, () => { console.log('listening port 3000'); });
