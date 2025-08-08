import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { BroadcastMessagesService } from './broadcastMessages.service';
import {
  CreateBroadcastMessageDto,
  UpdateBroadcastMessageDto,
} from './dto/broadcastMessages.dto';
import { BroadcastMessage } from './broadcastMessages.interface';

@Controller('broadcast-messages')
export class BroadcastMessagesController {
  constructor(
    private readonly broadcastMessagesService: BroadcastMessagesService,
  ) {}

  @Post()
  async createMessage(
    @Body() dto: CreateBroadcastMessageDto,
  ): Promise<{ id: string }> {
    const id = await this.broadcastMessagesService.createMessage(dto);
    return { id };
  }

  @Get(':id')
  async getMessageById(@Param('id') id: string): Promise<BroadcastMessage> {
    return await this.broadcastMessagesService.getMessageById(id);
  }

  @Patch(':id')
  async updateMessage(
    @Param('id') id: string,
    @Body() dto: UpdateBroadcastMessageDto,
  ): Promise<{ message: string }> {
    await this.broadcastMessagesService.updateMessage(id, dto);
    return { message: 'Message updated successfully' };
  }

  @Delete(':id')
  async deleteMessage(@Param('id') id: string): Promise<{ message: string }> {
    await this.broadcastMessagesService.deleteMessage(id);
    return { message: 'Message deleted successfully' };
  }

  @Get('/broadcast/:broadcastId')
  async getMessagesByBroadcast(
    @Param('broadcastId') broadcastId: string,
  ): Promise<BroadcastMessage[]> {
    return await this.broadcastMessagesService.getMessagesByBroadcast(
      broadcastId,
    );
  }

  @Get()
  async getAllMessages(): Promise<BroadcastMessage[]> {
    return await this.broadcastMessagesService.getAllMessages();
  }
}

// export interface BroadcastMessage {
//   id: string;
//   broadcastId: string;
//   content: string;
//   createdAt: string;
//   messageType: 'text' | 'image' | 'video' | 'other';
//   senderId: string;
//   senderUserName: string;
//   senderProfilePicture: string;
// }

// import { IsString, IsNotEmpty, IsOptional, IsIn } from 'class-validator';

// export class CreateBroadcastMessageDto {
//   @IsString()
//   @IsNotEmpty()
//   broadcastId: string;

//   @IsString()
//   @IsNotEmpty()
//   content: string;

//   @IsString()
//   @IsIn(['text', 'image', 'video', 'other'])
//   messageType: 'text' | 'image' | 'video' | 'other';

//   @IsString()
//   @IsNotEmpty()
//   senderId: string;

//   @IsString()
//   @IsNotEmpty()
//   senderUserName: string;

//   @IsString()
//   @IsNotEmpty()
//   senderProfilePicture: string;
// }

// export class UpdateBroadcastMessageDto {
//   @IsOptional()
//   @IsString()
//   content?: string;

//   @IsOptional()
//   @IsString()
//   @IsIn(['text', 'image', 'video', 'other'])
//   messageType?: string;
// }
