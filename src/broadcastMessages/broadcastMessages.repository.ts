import { Injectable } from '@nestjs/common';
import { BroadcastMessage } from './broadcastMessages.interface';
import { UpdateBroadcastMessageDto } from './dto/broadcastMessages.dto';
import { v4 as uuidv4 } from 'uuid';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class BroadcastMessagesRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService
      .getFirestore()
      .collection('broadcastMessages');
  }

  generateId(): string {
    return uuidv4();
  }

  async createMessage(message: BroadcastMessage): Promise<string> {
    await this.collection.doc(message.id).set(message);
    return message.id;
  }

  async getMessageById(id: string): Promise<BroadcastMessage | null> {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? (doc.data() as BroadcastMessage) : null;
  }

  async updateMessage(
    id: string,
    updateDto: UpdateBroadcastMessageDto,
  ): Promise<void> {
    await this.collection.doc(id).update({
      ...updateDto,
      updatedAt: new Date().toISOString(),
    });
  }

  async deleteMessage(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }

  async getMessagesByBroadcast(
    broadcastId: string,
  ): Promise<BroadcastMessage[]> {
    const snapshot = await this.collection
      .where('broadcastId', '==', broadcastId)
      .orderBy('createdAt', 'asc')
      .get();

    return snapshot.docs.map((doc) => doc.data() as BroadcastMessage);
  }

  async getAllMessages(): Promise<BroadcastMessage[]> {
    const snapshot = await this.collection.orderBy('createdAt', 'asc').get();
    return snapshot.docs.map((doc) => doc.data() as BroadcastMessage);
  }
}
