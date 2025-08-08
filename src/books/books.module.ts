import { Module } from '@nestjs/common';
import { BookController } from './books.controller';
import { BooksService } from './books.service';
import { BooksRepository } from './books.repository';
import { FirebaseModule } from '../firebase/firebase.module'; // ✅ Add this if needed

@Module({
  imports: [FirebaseModule], // ✅ Include this
  controllers: [BookController],
  providers: [BooksService, BooksRepository],
  exports: [BooksService, BooksRepository],
})
export class BooksModule {}
