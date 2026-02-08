import { Router } from 'express';
import { createProduct, getProducts } from '../controllers/product';
import validateProductSchema from '../validation/product';

const router = Router();

router.get('/', getProducts);
router.post('/', validateProductSchema, createProduct);

export default router;
