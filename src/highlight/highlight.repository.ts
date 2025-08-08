import { Injectable } from '@nestjs/common';
import { Highlight } from './highlight.interface';
import { CreateHighlightDto, UpdateHighlightDto } from './dto/highlight.dto';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class HighlightRepository {
  private readonly collection: FirebaseFirestore.CollectionReference;

  constructor(private readonly firebaseService: FirebaseService) {
    this.collection = this.firebaseService
      .getFirestore()
      .collection('highlights');
  }

  async create(dto: CreateHighlightDto): Promise<Highlight> {
    const now = new Date().toISOString();
    const data: Highlight = {
      ...dto,
      updatedAt: now,
    };
    await this.collection.doc(dto.id).set(data);
    return data;
  }

  async findAll(): Promise<Highlight[]> {
    const snapshot = await this.collection.get();
    return snapshot.docs.map((doc) => doc.data() as Highlight);
  }

  async findById(id: string): Promise<Highlight | null> {
    const doc = await this.collection.doc(id).get();
    return doc.exists ? (doc.data() as Highlight) : null;
  }

  async update(id: string, dto: UpdateHighlightDto): Promise<Highlight | null> {
    const docRef = this.collection.doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return null;

    const dataToUpdate = {
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    await docRef.update(dataToUpdate);

    const updatedDoc = await docRef.get();
    return updatedDoc.data() as Highlight;
  }

  async delete(id: string): Promise<void> {
    await this.collection.doc(id).delete();
  }
}
