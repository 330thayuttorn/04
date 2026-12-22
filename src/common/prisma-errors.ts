import {
  BadRequestException, ConflictException, NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';

export type ErrorContext = {
  entity: string;        // ชื่อสิ่งที่จัดการ เช่น 'หนังสือ' ใช้ในข้อความ 404
  id?: number;           // รหัสที่อ้างถึง (ถ้ามี)
  uniqueField?: string;  // ชื่อเขตข้อมูลที่มี Unique Constraint
  uniqueLabel?: string;  // ชื่อที่ใช้แสดงในข้อความ 409
};

// แปลงรหัสข้อผิดพลาดของ Prisma เป็นคำตอบตามรูปแบบของรายวิชา (ข้อ 5.2)
//   P2002 ค่าซ้ำ Unique Constraint  -> 409
//   P2025 ไม่พบแถวที่จะแก้/ลบ         -> 404
//   P2000 ข้อความยาวเกินคอลัมน์        -> 400
export function toHttpError(error: unknown, ctx: ErrorContext): unknown {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;

  if (error.code === 'P2025' && ctx.id !== undefined) {
    return new NotFoundException(`ไม่พบ${ctx.entity}รหัส ${ctx.id}`);
  }

  if (error.code === 'P2002') {
    const field = ctx.uniqueField ?? 'body';
    return new ConflictException({
      statusCode: 409,
      message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
      errors: [{ field, message: `${ctx.uniqueLabel ?? field} นี้ถูกใช้ไปแล้ว` }],
    });
  }

  if (error.code === 'P2000') {
    const details = error.meta?.driverAdapterError as
      { cause?: { column?: string } } | undefined;
    const column = details?.cause?.column ?? error.meta?.column_name;
    return new BadRequestException({
      statusCode: 400,
      message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
      errors: [{
        field: typeof column === 'string' ? column : 'body',
        message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
      }],
    });
  }

  return error;
}
