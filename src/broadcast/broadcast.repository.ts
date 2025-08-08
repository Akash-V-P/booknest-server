import { Injectable } from '@nestjs/common';
import { Broadcast } from './broadcast.interface';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class BroadcastRepository {
  private broadcastsCollection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.broadcastsCollection = this.firebaseService
      .getFirestore()
      .collection('broadcasts');
  }

  generateId(): string {
    return this.broadcastsCollection.doc().id;
  }

  async createBroadcast(data: Broadcast): Promise<string> {
    const newDocRef = this.broadcastsCollection.doc(data.id);
    await newDocRef.set(data);
    return newDocRef.id;
  }

  async getBroadcastById(id: string): Promise<Broadcast | null> {
    const doc = await this.broadcastsCollection.doc(id).get();
    if (!doc.exists) {
      return null;
    }
    const data = doc.data();
    return data ? ({ id: doc.id, ...data } as Broadcast) : null;
  }

  async updateBroadcast(
    id: string,
    updates: Partial<Broadcast>,
  ): Promise<void> {
    await this.broadcastsCollection.doc(id).update({
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  }

  async deleteBroadcast(id: string): Promise<void> {
    await this.broadcastsCollection.doc(id).delete();
  }

  async getAllBroadcasts(): Promise<Broadcast[]> {
    const snapshot = await this.broadcastsCollection.get();
    return snapshot.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() }) as Broadcast,
    );
  }

  async getBroadcastsByAuthor(authorId: string): Promise<Broadcast[]> {
    const snapshot = await this.broadcastsCollection
      .where('authorId', '==', authorId)
      .get();
    return snapshot.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() }) as Broadcast,
    );
  }
}
