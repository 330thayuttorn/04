import { Injectable, NotFoundException } from '@nestjs/common';
import { type Menu } from '../generated/prisma/client.js';
import { toHttpError } from '../common/prisma-errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  CreateMenuDto, QueryMenusDto, UpdateMenuDto,
} from './schemas/menu.schema.js';

const ERR = { entity: 'เมนู', uniqueField: 'sku', uniqueLabel: 'sku' };

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({ category, page, limit }: QueryMenusDto) {
    const where = category ? { category } : {};
    return this.prisma.$transaction(async (tx) => {
      const total = await tx.menu.count({ where });
      const totalPages = Math.ceil(total / limit);
      const data = page > totalPages ? [] : await tx.menu.findMany({
        where, skip: (page - 1) * limit, take: limit, orderBy: { id: 'asc' },
      });
      return {
        data: data.map((m) => this.toResponse(m)),
        meta: { page, limit, total, totalPages },
      };
    });
  }

  async search(keyword: string) {
    const needle = keyword.toLowerCase();
    const rows = await this.prisma.$queryRaw<Menu[]>`
      SELECT id, name, sku, category, price, spicyLevel, createdAt
      FROM menus
      WHERE LOCATE(CAST(${needle} AS BINARY), CAST(LOWER(name) AS BINARY)) > 0
      ORDER BY id ASC
    `;
    return rows.map((m) => this.toResponse(m));
  }

  async findOne(id: number) {
    const item = await this.prisma.menu.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return this.toResponse(item);
  }

  async create(data: CreateMenuDto) {
    try {
      return this.toResponse(await this.prisma.menu.create({ data }));
    } catch (error) {
      throw toHttpError(error, ERR);
    }
  }

  async update(id: number, data: UpdateMenuDto) {
    try {
      return this.toResponse(await this.prisma.menu.update({ where: { id }, data }));
    } catch (error) {
      throw toHttpError(error, { ...ERR, id });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      throw toHttpError(error, { ...ERR, id });
    }
  }

  private toResponse(item: Menu) {
    return { ...item, price: item.price.toNumber() };
  }
}
