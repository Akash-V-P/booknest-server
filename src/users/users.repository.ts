import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { User } from './users.interface';
import { FirebaseService } from '../firebase/firebase.service';
import * as admin from 'firebase-admin';

@Injectable()
export class UserRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService.getFirestore().collection('users');
  }

  generateId(): string {
    return uuidv4();
  }

  async createUser(user: User): Promise<string> {
    try {
      console.log('Creating user:', user); // debug log
      await this.collection.doc(user.id).set(user);
      return user.id;
    } catch (err) {
      console.error('Error writing to Firestore:', err);
      throw new InternalServerErrorException('Failed to create user');
    }
  }

  async getUserById(id: string): Promise<User | null> {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? (doc.data() as User) : null;
  }

  async getUserByFirebaseUid(firebaseUid: string): Promise<User | null> {
    try {
      const snapshot = await this.collection
        .where('firebaseUid', '==', firebaseUid)
        .limit(1)
        .get();

      if (snapshot.empty) return null;

      return snapshot.docs[0].data() as User;
    } catch (error) {
      console.error('Error fetching user by firebaseUid:', error);
      throw new InternalServerErrorException('Error fetching user');
    }
  }

  async updateUser(id: string, updates: Partial<User>): Promise<void> {
    await this.collection.doc(id).update(updates);
  }

  async deleteUser(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }

  async getAllUsers(): Promise<User[]> {
    const snapshot = await this.collection.get();
    return snapshot.docs.map((doc) => doc.data() as User);
  }

  async addBookToUser(firebaseUid: string, bookId: string): Promise<void> {
    try {
      const snapshot = await this.collection
        .where('firebaseUid', '==', firebaseUid)
        .limit(1)
        .get();

      if (snapshot.empty) {
        throw new Error('User not found');
      }

      const userDocRef = snapshot.docs[0].ref;

      await userDocRef.update({
        books: admin.firestore.FieldValue.arrayUnion(bookId),
      });
    } catch (error) {
      console.error('Failed to add book to user:', error);
      throw new InternalServerErrorException('Failed to add book to user');
    }
  }
}
