import { Joi, celebrate } from 'celebrate';

const validateOrderSchema = celebrate({
  body: Joi.object({
    payment: Joi.string()
      .valid('card', 'online')
      .required()
      .messages({
        'any.only': 'Поле способ оплаты должно быть либо "card", либо "online"',
        'any.required': 'Поле способ оплаты обязательно для заполнения',
      }),
    email: Joi.string()
      .email()
      .required()
      .pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      .messages({
        'string.email': 'Невалидный формат email',
        'any.required': 'Email обязательно для заполнения',
      }),
    phone: Joi.string()
      .required()
      .messages({
        'any.required': 'Телефон обязателен для заполнения',
      }),
    address: Joi.string()
      .required()
      .messages({
        'string.base': 'Адрес должен быть строкой',
        'any.required': 'Адрес обязателен для заполнения',
      }),
    total: Joi.number()
      .positive()
      .required()
      .messages({
        'number.base': 'Стоимость должна быть числом',
        'number.positive': 'Стоимость должна быть положительным числом',
        'any.required': 'Стоимость обязательна для заполнения',
      }),
    items: Joi.array()
      .items(Joi.string().pattern(/^[0-9a-fA-F]{24}$/))
      .min(1)
      .required()
      .messages({
        'array.base': 'Товары должны быть массивом',
        'array.min': 'Товары должны содержать минимум 1 элемент',
        'string.pattern.base': 'ID товара должен быть валидным',
        'any.required': 'Товары обязательны для заполнения',
      }),
  }),
});

export default validateOrderSchema;
