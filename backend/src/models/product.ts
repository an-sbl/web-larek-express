import mongoose from 'mongoose';

interface IImage {
    fileName: string;
    originalName: string;
}
interface IProduct {
  title: string;
  image: IImage;
  category: string;
  description?: string;
  price: number | null;
}
const imageSchema = new mongoose.Schema<IImage>({
  fileName: {
    type: String,
    required: true,

  },
  originalName: {
    type: String,
    required: true,
  },
});
const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    minlength: [2, 'Название должно содержать минимум 2 символа'],
    maxlength: [30, 'Название не должно превышать 30 символов'],
    required: [true, 'Название товара обязательно'],
    unique: true,
  },
  image: {
    type: imageSchema,
    required: [true, 'Изображение товара обязательно'],
  },
  category: {
    type: String,
    required: [true, 'Категория товара обязательна'],
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null,
  },
});

export default mongoose.model<IProduct>('product', productSchema, 'product');
