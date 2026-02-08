import { Router } from 'express';
import createOrder from '../controllers/order';
import validateOrderSchema from '../validation/order';

const router = Router();

router.post('/', validateOrderSchema, createOrder);

export default router;
