import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto, UpdateBookDto } from './dto/books.dto';
import { Book } from './books.interface';

@Controller('books')
export class BookController {
  constructor(private readonly bookService: BooksService) {}

  @Post()
  async createBook(@Body() dto: CreateBookDto): Promise<Book> {
    return this.bookService.createBook(dto);
  }

  @Get(':id')
  async getBook(@Param('id') id: string): Promise<Book> {
    return this.bookService.getBookById(id);
  }

  @Get('author/:authorId')
  async getBooksByAuthor(@Param('authorId') authorId: string): Promise<Book[]> {
    return this.bookService.getBooksByAuthor(authorId);
  }

  @Get()
  async getAllBooks(): Promise<Book[]> {
    return this.bookService.getAllBooks();
  }

  @Patch(':id')
  async updateBook(
    @Param('id') id: string,
    @Body() dto: UpdateBookDto,
  ): Promise<Book> {
    return this.bookService.updateBook(id, dto);
  }

  @Delete(':id')
  async deleteBook(@Param('id') id: string): Promise<{ message: string }> {
    await this.bookService.deleteBook(id);
    return { message: 'Book deleted successfully' };
  }
}

// // Books.interface
// export interface Book {
//   id: string; // Firestore document ID
//   authorId: string;
//   authorName: string;
//   title: string;
//   description: string;
//   gener: string;
//   coverImageUrl: string;
//   samplePdfUrl: string;
//   isFree: boolean;
//   price: number;
//   createdAt: string; // ISO string
// }

// // Books.dto
// import {
//   IsString,
//   IsNotEmpty,
//   IsUrl,
//   IsBoolean,
//   IsNumber,
//   IsOptional,
// } from 'class-validator';

// export class CreateBookDto {
//   @IsString()
//   @IsNotEmpty()
//   authorId: string;

//   @IsString()
//   @IsNotEmpty()
//   authorName: string;

//   @IsString()
//   @IsNotEmpty()
//   title: string;

//   @IsString()
//   @IsNotEmpty()
//   description: string;

//   @IsUrl()
//   @IsNotEmpty()
//   coverImageUrl: string;

//   @IsUrl()
//   @IsNotEmpty()
//   samplePdfUrl: string;

//   @IsBoolean()
//   isFree: boolean;

//   @IsNumber()
//   price: number;

//   @IsString()
//   @IsNotEmpty()
//   gener: string;
// }

// export class UpdateBookDto {
//   @IsString()
//   @IsOptional()
//   title?: string;

//   @IsString()
//   @IsOptional()
//   description?: string;

//   @IsUrl()
//   @IsOptional()
//   coverImageUrl?: string;

//   @IsUrl()
//   @IsOptional()
//   samplePdfUrl?: string;

//   @IsBoolean()
//   @IsOptional()
//   isFree?: boolean;

//   @IsNumber()
//   @IsOptional()
//   price?: number;

//   @IsString()
//   @IsNotEmpty()
//   gener: string;
// }
