import { Injectable, NotFoundException } from '@nestjs/common';
import { BroadcastMessagesRepository } from './broadcastMessages.repository';
import { BroadcastMessage } from './broadcastMessages.interface';
import {
  CreateBroadcastMessageDto,
  UpdateBroadcastMessageDto,
} from './dto/broadcastMessages.dto';

@Injectable()
export class BroadcastMessagesService {
  constructor(
    private readonly broadcastMessagesRepository: BroadcastMessagesRepository,
  ) {}

  async createMessage(dto: CreateBroadcastMessageDto): Promise<string> {
    const id = this.broadcastMessagesRepository.generateId();
    const message: BroadcastMessage = {
      id,
      broadcastId: dto.broadcastId,
      content: dto.content,
      messageType: dto.messageType,
      // senderId: dto.senderId,
      // senderUserName: dto.senderUserName,
      // senderProfilePicture: dto.senderProfilePicture,
      createdAt: new Date().toISOString(),
    };

    return await this.broadcastMessagesRepository.createMessage(message);
  }

  async getMessageById(id: string): Promise<BroadcastMessage> {
    const message = await this.broadcastMessagesRepository.getMessageById(id);
    if (!message) {
      throw new NotFoundException(`Message with ID ${id} not found`);
    }
    return message;
  }

  async updateMessage(
    id: string,
    updateDto: UpdateBroadcastMessageDto,
  ): Promise<void> {
    const existing = await this.broadcastMessagesRepository.getMessageById(id);
    if (!existing) {
      throw new NotFoundException(`Message with ID ${id} not found`);
    }
    await this.broadcastMessagesRepository.updateMessage(id, updateDto);
  }

  async deleteMessage(id: string): Promise<void> {
    const existing = await this.broadcastMessagesRepository.getMessageById(id);
    if (!existing) {
      throw new NotFoundException(`Message with ID ${id} not found`);
    }
    await this.broadcastMessagesRepository.deleteMessage(id);
  }

  async getMessagesByBroadcast(
    broadcastId: string,
  ): Promise<BroadcastMessage[]> {
    return await this.broadcastMessagesRepository.getMessagesByBroadcast(
      broadcastId,
    );
  }

  async getAllMessages(): Promise<BroadcastMessage[]> {
    return await this.broadcastMessagesRepository.getAllMessages();
  }
}
