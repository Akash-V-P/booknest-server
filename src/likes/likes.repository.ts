import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Like } from './likes.interface';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class LikeRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService.getFirestore().collection('likes');
  }

  generateId(): string {
    return uuidv4();
  }

  async createLike(like: Like): Promise<string> {
    await this.collection.doc(like.id).set(like);
    return like.id;
  }

  async deleteLike(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }

  async getLikeByUserAndBook(
    userId: string,
    bookId: string,
  ): Promise<Like | null> {
    const snapshot = await this.collection
      .where('userId', '==', userId)
      .where('bookId', '==', bookId)
      .limit(1)
      .get();

    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Like;
  }

  async getLikesByBook(bookId: string): Promise<Like[]> {
    const snapshot = await this.collection
      .where('bookId', '==', bookId)
      .orderBy('createdAt', 'asc')
      .get();

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Like);
  }

  async countLikesByBook(bookId: string): Promise<number> {
    const snapshot = await this.collection.where('bookId', '==', bookId).get();
    return snapshot.size;
  }
}
