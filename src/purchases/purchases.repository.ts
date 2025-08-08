import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Purchase } from './purchases.interface';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class PurchaseRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService
      .getFirestore()
      .collection('purchases');
  }

  generateId(): string {
    return uuidv4();
  }

  async createPurchase(purchase: Purchase): Promise<string> {
    await this.collection.doc(purchase.id).set(purchase);
    return purchase.id;
  }

  async getPurchaseById(id: string): Promise<Purchase | null> {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? (doc.data() as Purchase) : null;
  }

  async getPurchasesByUser(userId: string): Promise<Purchase[]> {
    const snapshot = await this.collection.where('userId', '==', userId).get();
    return snapshot.docs.map((doc) => doc.data() as Purchase);
  }

  async getPurchasesByBook(bookId: string): Promise<Purchase[]> {
    const snapshot = await this.collection.where('bookId', '==', bookId).get();
    return snapshot.docs.map((doc) => doc.data() as Purchase);
  }

  async getAllPurchases(): Promise<Purchase[]> {
    const snapshot = await this.collection.get();
    return snapshot.docs.map((doc) => doc.data() as Purchase);
  }

  async deletePurchase(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }
}
