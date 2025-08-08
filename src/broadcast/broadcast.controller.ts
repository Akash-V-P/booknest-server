import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { BroadcastService } from './broadcast.service';
import { CreateBroadcastDto, UpdateBroadcastDto } from './dto/broadcast.dto';
import { Broadcast } from './broadcast.interface';

@Controller('broadcasts')
export class BroadcastController {
  constructor(private readonly broadcastService: BroadcastService) {}

  @Post()
  async createBroadcast(
    @Body() body: { authorId: string; data: CreateBroadcastDto },
  ): Promise<{ id: string }> {
    try {
      const id = await this.broadcastService.createBroadcast(
        body.authorId, // authorId
        body.data, // CreateBroadcastDto
      );
      return { id };
    } catch (error: unknown) {
      // Handle error and log it
      if (error instanceof Error) {
        console.error('Error creating broadcast:', error.message);
      } else {
        console.error('Unknown error:', error);
      }
      throw new Error('Failed to create broadcast');
    }
  }

  @Get(':id')
  async getBroadcastById(@Param('id') id: string): Promise<Broadcast> {
    try {
      return await this.broadcastService.getBroadcastById(id);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error fetching broadcast:', error.message);
      } else {
        console.error('Unknown error:', error);
      }
      throw new Error('Failed to fetch broadcast');
    }
  }

  @Patch(':id')
  async updateBroadcast(
    @Param('id') id: string,
    @Body() updateDto: UpdateBroadcastDto,
  ): Promise<{ message: string }> {
    try {
      await this.broadcastService.updateBroadcast(id, updateDto);
      return { message: 'Broadcast updated successfully' };
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error updating broadcast:', error.message);
      } else {
        console.error('Unknown error:', error);
      }
      throw new Error('Failed to update broadcast');
    }
  }

  @Delete(':id')
  async deleteBroadcast(@Param('id') id: string): Promise<{ message: string }> {
    try {
      await this.broadcastService.deleteBroadcast(id);
      return { message: 'Broadcast deleted successfully' };
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error deleting broadcast:', error.message);
      } else {
        console.error('Unknown error:', error);
      }
      throw new Error('Failed to delete broadcast');
    }
  }

  @Get()
  async getAllBroadcasts(): Promise<Broadcast[]> {
    try {
      return await this.broadcastService.getAllBroadcasts();
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error fetching all broadcasts:', error.message);
      } else {
        console.error('Unknown error:', error);
      }
      throw new Error('Failed to fetch all broadcasts');
    }
  }

  @Get('author/:authorId')
  async getByAuthor(@Param('authorId') authorId: string): Promise<Broadcast[]> {
    return await this.broadcastService.getBroadcastsByAuthor(authorId);
  }
}

// BroadcastController.dto
// import { IsString, IsOptional, IsBoolean } from 'class-validator';

// export class CreateBroadcastDto {
//   @IsString()
//   authorId: string; // Firebase UID

//   @IsString()
//   authorName: string;

//   @IsString()
//   authorProfilePicture: string;

//   @IsString()
//   description: string;

//   @IsString()
//   title: string;

//   @IsBoolean()
//   @IsOptional()
//   isMessagingEnabled?: boolean; // Default can be true if not passed
// }

// export class UpdateBroadcastDto {
//   @IsOptional()
//   @IsString()
//   authorName?: string;

//   @IsOptional()
//   @IsString()
//   authorProfilePicture?: string;

//   @IsOptional()
//   @IsString()
//   description?: string;

//   @IsOptional()
//   @IsString()
//   title?: string;

//   @IsOptional()
//   @IsBoolean()
//   isMessagingEnabled?: boolean;
// }

// BroadcastController.interface
// export interface Broadcast {
//   id: string; // Firestore document ID
//   authorId: string;
//   authorName: string;
//   authorProfilePicture: string;
//   title: string;
//   description: string;
//   isMessagingEnabled: boolean;
//   createdAt: string;
//   updatedAt: string;
// }
