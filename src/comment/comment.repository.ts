import { Injectable } from '@nestjs/common';
import { Comment } from './comment.interface';
import { UpdateCommentDto } from './dto/comment.dto';
import { v4 as uuidv4 } from 'uuid';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class CommentRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService
      .getFirestore()
      .collection('comments');
  }

  generateId(): string {
    return uuidv4();
  }

  async createComment(comment: Comment): Promise<string> {
    await this.collection.doc(comment.id).set(comment);
    return comment.id;
  }

  async getCommentById(id: string): Promise<Comment | null> {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? (doc.data() as Comment) : null;
  }

  async updateComment(id: string, updateDto: UpdateCommentDto): Promise<void> {
    await this.collection.doc(id).update({
      ...updateDto,
      updatedAt: new Date().toISOString(),
    });
  }

  async deleteComment(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }

  async getCommentsByBook(bookId: string): Promise<Comment[]> {
    const snapshot = await this.collection
      .where('bookId', '==', bookId)
      .orderBy('createdAt', 'asc')
      .get();

    return snapshot.docs.map((doc) => doc.data() as Comment);
  }

  async getAllComments(): Promise<Comment[]> {
    const snapshot = await this.collection.orderBy('createdAt', 'desc').get();
    return snapshot.docs.map((doc) => doc.data() as Comment);
  }
}
