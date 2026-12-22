import { z } from 'zod';
import {
  intSchema, LimitSchema, moneySchema, notEmpty, PageSchema,
} from '../../common/schemas.js';

const MenuShape = z.object({
  name: z.string({ error: 'name ต้องเป็นข้อความ' }).trim()
    .min(1, 'ต้องระบุ name').max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
  sku: z.string({ error: 'sku ต้องเป็นข้อความ' }).trim()
    .min(1, 'sku ต้องไม่เป็นข้อความว่าง')
    .max(20, 'sku ต้องยาวไม่เกิน 20 อักขระ')
    .optional(),
  category: z.string({ error: 'category ต้องเป็นข้อความ' }).trim()
    .min(1, 'ต้องระบุ category').max(30, 'category ต้องยาวไม่เกิน 30 อักขระ'),
  price: moneySchema('price'),
  spicyLevel: intSchema('spicyLevel', 0, 5),
});

export const CreateMenuSchema = MenuShape;

export const UpdateMenuSchema = MenuShape
  .partial()
  .strict()
  .refine(notEmpty.check, { message: notEmpty.message });

export const QueryMenusSchema = z.object({
  category: z.string().trim().min(1, 'category ต้องไม่เป็นค่าว่าง').optional(),
  page: PageSchema,
  limit: LimitSchema,
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
