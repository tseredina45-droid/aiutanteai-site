import { z } from 'zod';

export const leadFormSchema = z.object({
  name: z
    .string()
    .optional()
    .default('Клиент'),
  phone: z
    .string({ required_error: 'Пожалуйста, укажите контактный телефон' })
    .min(10, 'Введите корректный номер телефона')
    .max(25, 'Номер телефона слишком длинный')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Номер телефона содержит недопустимые символы'),
  email: z
    .string()
    .email('Введите корректный email адрес')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .max(1000, 'Сообщение не должно превышать 1000 символов')
    .optional()
    .or(z.literal('')),
  agreeToPolicy: z
    .boolean()
    .refine((val) => val === true, {
      message: 'Необходимо согласиться с политикой конфиденциальности',
    }),
  // Honeypot поле для защиты от ботов
  website: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
