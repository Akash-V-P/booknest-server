import { Injectable, NotFoundException } from '@nestjs/common';
import { BroadcastRepository } from './broadcast.repository';
import { Broadcast } from './broadcast.interface';
import { CreateBroadcastDto, UpdateBroadcastDto } from './dto/broadcast.dto';

@Injectable()
export class BroadcastService {
  constructor(private readonly broadcastRepository: BroadcastRepository) {}

  async createBroadcast(
    authorId: string,
    createBroadcastDto: CreateBroadcastDto,
  ): Promise<string> {
    const id = this.broadcastRepository.generateId();

    const broadcast: Broadcast = {
      id,
      authorId,
      authorName: createBroadcastDto.authorName,
      authorProfilePicture: createBroadcastDto.authorProfilePicture,
      title: createBroadcastDto.title,
      description: createBroadcastDto.description,
      isMessagingEnabled: createBroadcastDto.isMessagingEnabled ?? false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return await this.broadcastRepository.createBroadcast(broadcast);
  }

  async getBroadcastById(id: string): Promise<Broadcast> {
    const broadcast = await this.broadcastRepository.getBroadcastById(id);
    if (!broadcast) {
      throw new NotFoundException(`Broadcast with ID ${id} not found`);
    }
    return broadcast;
  }

  async updateBroadcast(
    id: string,
    updateBroadcastDto: UpdateBroadcastDto,
  ): Promise<void> {
    const existing = await this.broadcastRepository.getBroadcastById(id);
    if (!existing) {
      throw new NotFoundException(`Broadcast with ID ${id} not found`);
    }
    await this.broadcastRepository.updateBroadcast(id, updateBroadcastDto);
  }

  async deleteBroadcast(id: string): Promise<void> {
    const existing = await this.broadcastRepository.getBroadcastById(id);
    if (!existing) {
      throw new NotFoundException(`Broadcast with ID ${id} not found`);
    }
    await this.broadcastRepository.deleteBroadcast(id);
  }

  async getAllBroadcasts(): Promise<Broadcast[]> {
    return await this.broadcastRepository.getAllBroadcasts();
  }

  async getBroadcastsByAuthor(authorId: string): Promise<Broadcast[]> {
    return this.broadcastRepository.getBroadcastsByAuthor(authorId);
  }
}
