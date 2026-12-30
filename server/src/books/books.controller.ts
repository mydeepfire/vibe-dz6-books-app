import { Body, Controller, Get, Post } from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './book.interface';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() body: { title: string; author: string }): Book {
    return this.booksService.create(body.title, body.author);
  }
}
