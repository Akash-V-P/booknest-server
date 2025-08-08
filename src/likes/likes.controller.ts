import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  Query,
  Body,
} from '@nestjs/common';
import { LikeService } from './likes.service';
import { CreateLikeDto } from './dto/likes.dto';
import { Like } from './likes.interface';

@Controller('likes')
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post()
  async createLike(@Body() dto: CreateLikeDto): Promise<{ id: string }> {
    const id = await this.likeService.createLike(dto);
    return { id };
  }

  @Delete()
  async deleteLike(
    @Query('userId') userId: string,
    @Query('bookId') bookId: string,
  ): Promise<{ message: string }> {
    await this.likeService.deleteLike(userId, bookId);
    return { message: 'Like deleted successfully' };
  }

  @Get('/book/:bookId')
  async getLikesByBook(@Param('bookId') bookId: string): Promise<Like[]> {
    return await this.likeService.getLikesByBook(bookId);
  }

  @Get('/count/:bookId')
  async countLikesByBook(
    @Param('bookId') bookId: string,
  ): Promise<{ count: number }> {
    const count = await this.likeService.countLikesByBook(bookId);
    return { count };
  }

  @Get('/hasLiked')
  async hasUserLikedBook(
    @Query('userId') userId: string,
    @Query('bookId') bookId: string,
  ): Promise<{ liked: boolean }> {
    const liked = await this.likeService.hasUserLikedBook(userId, bookId);
    return { liked };
  }
}
