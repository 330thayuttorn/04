import { z } from 'zod';

// ---- Pagination ----
export const PageSchema = z.coerce.number()
  .int('page ต้องเป็นจำนวนเต็ม')
  .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
  .default(1);

export const LimitSchema = z.coerce.number()
  .int('limit ต้องเป็นจำนวนเต็ม')
  .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
  .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
  .default(10);

// ---- ค้นหา ?q= ----
export const SearchSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});
export type SearchDto = z.infer<typeof SearchSchema>;

// ---- id ใน path: ตรวจเป็นจำนวนเต็มในช่วงของ INT แล้วจึงแปลงเป็นตัวเลข ----
export const IdParamSchema = z.object({
  id: z.string()
    .regex(/^-?\d+$/, { error: 'id ต้องเป็นจำนวนเต็ม', abort: true }) // หยุดทันที ไม่ให้เกิดข้อความ NaN ซ้ำ
    .transform(Number)
    .pipe(
      z.number().int()
        .min(-2_147_483_648, 'id อยู่นอกช่วงของชนิด INT')
        .max(2_147_483_647, 'id อยู่นอกช่วงของชนิด INT'),
    ),
});
export type IdParamDto = z.infer<typeof IdParamSchema>;

// ---- จำนวนเงิน DECIMAL(10,2): ไม่ติดลบ ทศนิยมไม่เกิน 2 ตำแหน่ง ไม่เกินค่าสูงสุดของคอลัมน์ ----
export const moneySchema = (name: string) =>
  z.number({ error: `${name} ต้องเป็นตัวเลข` })
    .min(0, `${name} ต้องไม่ติดลบ`)
    .max(99_999_999.99, `${name} เกินค่าสูงสุดของ DECIMAL(10,2)`)
    .refine(
      (v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6,
      `${name} ต้องมีทศนิยมไม่เกิน 2 ตำแหน่ง`,
    );

// ---- จำนวนเต็มไม่ติดลบในช่วงของ INT ----
export const intSchema = (name: string, min: number, max: number) =>
  z.number({ error: `${name} ต้องเป็นตัวเลข` })
    .int(`${name} ต้องเป็นจำนวนเต็ม`)
    .min(min, `${name} ต้องตั้งแต่ ${min} ขึ้นไป`)
    .max(max, `${name} ต้องไม่เกิน ${max}`);

// ---- PATCH ห้ามส่ง Body ว่าง ----
export const notEmpty = {
  check: (data: object) => Object.keys(data).length > 0,
  message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
};
