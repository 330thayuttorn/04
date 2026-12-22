import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { books } from '../src/books/books.data.js';
import { menus } from '../src/menus/menus.data.js';


const url = process.env.DATABASE_URL;
if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

try {
  // upsert + id คงที่ + update: {} = สั่งซ้ำกี่ครั้งก็ได้จำนวนแถวเท่าเดิม
  // และไม่ทับข้อมูลที่แก้ผ่าน API ไปแล้ว
  await prisma.$transaction([
    ...books.map((b) =>
      prisma.book.upsert({ where: { id: b.id }, create: b, update: {} })),
    
    ...menus.map((m) =>
      prisma.menu.upsert({ where: { id: m.id }, create: m, update: {} })),
    
  ]);
  console.log(
    'ข้อมูลตั้งต้นพร้อมแล้ว',
    { books: books.length, 
      menus: menus.length,  },
  );
} finally {
  await prisma.$disconnect();
}
