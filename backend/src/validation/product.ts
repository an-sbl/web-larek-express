import { Joi, celebrate } from 'celebrate';

const validateProductSchema = celebrate({
  body: Joi.object({
    title: Joi.string()
      .min(2)
      .max(30)
      .required()
      .messages({
        'string.base': 'Название должно быть строкой',
        'string.empty': 'Название не может быть пустым',
        'string.min': 'Название должно содержать минимум 2 символа',
        'string.max': 'Название не должно превышать 30 символов',
        'any.required': 'Название обязательно для заполнения',
      }),
    image: Joi.object({
      fileName: Joi.string().required().messages({
        'string.base': 'Название файла должно быть строкой',
        'any.required': 'Название файла обязательно для заполнения',
      }),
      originalName: Joi.string().required().messages({
        'string.base': 'Название должен быть строкой',
        'any.required': 'Название обязательно для заполнения',
      }),
    }).required().messages({
      'any.required': 'Изображение обязательно',
    }),
    category: Joi.string()
      .required()
      .messages({
        'string.base': 'Категория должна быть строкой',
        'string.empty': 'Категория не может быть пустой',
        'any.required': 'Категория обязательна для заполнения',
      }),
    description: Joi.string()
      .allow('')
      .optional()
      .messages({
        'string.base': 'Описание должно быть строкой',
      }),
    price: Joi.number()
      .min(0)
      .allow(null)
      .optional()
      .default(null)
      .messages({
        'number.base': 'Цена должна быть числом',
        'number.min': 'Цена не может быть отрицательной',
      }),
  }),
});

export default validateProductSchema;
