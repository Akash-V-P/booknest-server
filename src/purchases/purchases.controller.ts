import { Controller, Post, Get, Delete, Param, Body } from '@nestjs/common';
import { PurchaseService } from './purchases.service';
import { CreatePurchaseDto } from './dto/purchases.dto';
import { Purchase } from './purchases.interface';

@Controller('purchases')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Post()
  async create(@Body() dto: CreatePurchaseDto): Promise<{ id: string }> {
    const id = await this.purchaseService.createPurchase(dto);
    return { id };
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<Purchase> {
    return this.purchaseService.getPurchaseById(id);
  }

  @Get('/user/:userId')
  async getByUser(@Param('userId') userId: string): Promise<Purchase[]> {
    return this.purchaseService.getPurchasesByUser(userId);
  }

  @Get('/book/:bookId')
  async getByBook(@Param('bookId') bookId: string): Promise<Purchase[]> {
    return this.purchaseService.getPurchasesByBook(bookId);
  }

  @Get()
  async getAll(): Promise<Purchase[]> {
    return this.purchaseService.getAllPurchases();
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<{ message: string }> {
    await this.purchaseService.deletePurchase(id);
    return { message: 'Purchase deleted successfully' };
  }
}
