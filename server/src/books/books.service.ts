import { BadRequestException, Injectable } from '@nestjs/common';
import { Book } from './book.interface';

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Чистый код', author: 'Роберт Мартин' },
  ];
  private nextId = 2;

  findAll(): Book[] {
    return this.books;
  }

  create(title: string, author: string): Book {
    const cleanTitle = title?.trim();
    const cleanAuthor = author?.trim();

    if (!cleanTitle || !cleanAuthor) {
      throw new BadRequestException('Название и автор не могут быть пустыми');
    }

    const newBook: Book = {
      id: this.nextId++,
      title: cleanTitle,
      author: cleanAuthor,
    };
    this.books.push(newBook);
    return newBook;
  }
}
