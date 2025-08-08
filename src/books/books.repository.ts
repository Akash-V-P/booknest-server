import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Book } from './books.interface';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class BooksRepository {
  private collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService.getFirestore().collection('books');
  }

  generateId(): string {
    return uuidv4();
  }

  async createBook(book: Book): Promise<string> {
    await this.collection.doc(book.id).set(book);
    return book.id;
  }

  async getBookById(id: string): Promise<Book | null> {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? (doc.data() as Book) : null;
  }

  async getBooksByAuthor(authorId: string): Promise<Book[]> {
    const snapshot = await this.collection
      .where('authorId', '==', authorId)
      .get();
    return snapshot.docs.map((doc) => doc.data() as Book);
  }

  async getAllBooks(): Promise<Book[]> {
    const snapshot = await this.collection.get();
    return snapshot.docs.map((doc) => doc.data() as Book);
  }

  async updateBook(id: string, updates: Partial<Book>): Promise<void> {
    await this.collection.doc(id).update(updates);
  }

  async deleteBook(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }
}
