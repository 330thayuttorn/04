import {
  Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  IdParamSchema, SearchSchema, type IdParamDto, type SearchDto,
} from '../common/schemas.js';
import { MenusService } from './menus.service.js';
import {
  CreateMenuSchema, QueryMenusSchema, UpdateMenuSchema,
  type CreateMenuDto, type QueryMenusDto, type UpdateMenuDto,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly service: MenusService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryMenusSchema)) q: QueryMenusDto) {
    return this.service.findAll(q);
  }

  @Get('search') // ต้องอยู่ก่อน :id
  async search(@Query(new ZodValidationPipe(SearchSchema)) { q }: SearchDto) {
    return { data: await this.service.search(q) };
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(IdParamSchema)) { id }: IdParamDto) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(
    @Param(new ZodValidationPipe(IdParamSchema)) { id }: IdParamDto,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param(new ZodValidationPipe(IdParamSchema)) { id }: IdParamDto): Promise<void> {
    await this.service.remove(id);
  }
}
