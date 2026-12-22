import { Module } from '@nestjs/common';
import { BooksModule } from './books/books.module.js';
import { MenusModule } from './menus/menus.module.js';

@Module({
  imports: [BooksModule, MenusModule, ],
})
export class AppModule {}
