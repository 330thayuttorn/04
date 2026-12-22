import 'reflect-metadata';
import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { z } from 'zod';
import { AppModule } from './app.module.js';

async function bootstrap() {
  z.config(z.locales.th()); // ข้อความมาตรฐานของ Zod เป็นภาษาไทย
  const app = await NestFactory.create(AppModule);
  app.enableVersioning({ type: VersioningType.URI });
  app.enableShutdownHooks(); // ให้ PrismaService ปิดการเชื่อมต่อเมื่อได้รับสัญญาณหยุด
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
