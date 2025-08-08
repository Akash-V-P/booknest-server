import { Injectable, NotFoundException } from '@nestjs/common';
import { BooksRepository } from './books.repository';
import { Book } from './books.interface';
import { CreateBookDto, UpdateBookDto } from './dto/books.dto';

@Injectable()
export class BooksService {
  constructor(private readonly bookRepo: BooksRepository) {}

  async createBook(dto: CreateBookDto): Promise<Book> {
    const id = this.bookRepo.generateId();
    const now = new Date().toISOString();

    const book: Book = {
      id,
      createdAt: now,
      ...dto,
    };

    await this.bookRepo.createBook(book);
    return book;
  }

  async getBookById(id: string): Promise<Book> {
    const book = await this.bookRepo.getBookById(id);
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async getBooksByAuthor(authorId: string): Promise<Book[]> {
    return this.bookRepo.getBooksByAuthor(authorId);
  }

  async getAllBooks(): Promise<Book[]> {
    return this.bookRepo.getAllBooks();
  }

  async updateBook(id: string, dto: UpdateBookDto): Promise<Book> {
    const book = await this.getBookById(id);
    const updates: Partial<Book> = {
      ...dto,
    };
    await this.bookRepo.updateBook(id, updates);
    return { ...book, ...updates };
  }

  async deleteBook(id: string): Promise<void> {
    const book = await this.getBookById(id);
    if (!book) throw new NotFoundException('Book not found');
    await this.bookRepo.deleteBook(id);
  }
}
