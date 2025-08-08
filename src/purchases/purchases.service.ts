import { Injectable, NotFoundException } from '@nestjs/common';
import { PurchaseRepository } from './purchases.repository';
import { CreatePurchaseDto } from './dto/purchases.dto';
import { Purchase } from './purchases.interface';

@Injectable()
export class PurchaseService {
  constructor(private readonly purchaseRepository: PurchaseRepository) {}

  async createPurchase(dto: CreatePurchaseDto): Promise<string> {
    const id = this.purchaseRepository.generateId();
    const purchase: Purchase = {
      id,
      bookId: dto.bookId,
      bookTitle: dto.bookTitle,
      bookCoverImage: dto.bookCoverImage,
      userId: dto.userId,
      userName: dto.userName,
      price: dto.price,
      createdAt: new Date().toISOString(),
    };

    return this.purchaseRepository.createPurchase(purchase);
  }

  async getPurchaseById(id: string): Promise<Purchase> {
    const purchase = await this.purchaseRepository.getPurchaseById(id);
    if (!purchase) {
      throw new NotFoundException(`Purchase with ID ${id} not found`);
    }
    return purchase;
  }

  async getPurchasesByUser(userId: string): Promise<Purchase[]> {
    return this.purchaseRepository.getPurchasesByUser(userId);
  }

  async getPurchasesByBook(bookId: string): Promise<Purchase[]> {
    return this.purchaseRepository.getPurchasesByBook(bookId);
  }

  async getAllPurchases(): Promise<Purchase[]> {
    return this.purchaseRepository.getAllPurchases();
  }

  async deletePurchase(id: string): Promise<void> {
    const purchase = await this.purchaseRepository.getPurchaseById(id);
    if (!purchase) {
      throw new NotFoundException(`Purchase with ID ${id} not found`);
    }
    await this.purchaseRepository.deletePurchase(id);
  }
}
