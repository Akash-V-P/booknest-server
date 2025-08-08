import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { LikeRepository } from './likes.repository';
import { CreateLikeDto } from './dto/likes.dto';
import { Like } from './likes.interface';

@Injectable()
export class LikeService {
  constructor(private readonly likeRepository: LikeRepository) {}

  async createLike(dto: CreateLikeDto): Promise<string> {
    const existing = await this.likeRepository.getLikeByUserAndBook(
      dto.userId,
      dto.bookId,
    );
    if (existing) {
      throw new ConflictException('User has already liked this book');
    }

    const id = this.likeRepository.generateId();
    const like: Like = {
      id,
      bookId: dto.bookId,
      bookTitle: dto.bookTitle,
      userId: dto.userId,
      userName: dto.userName,
      createdAt: new Date().toISOString(),
    };

    return await this.likeRepository.createLike(like);
  }

  async deleteLike(userId: string, bookId: string): Promise<void> {
    const existing = await this.likeRepository.getLikeByUserAndBook(
      userId,
      bookId,
    );
    if (!existing) {
      throw new NotFoundException('Like not found');
    }
    await this.likeRepository.deleteLike(existing.id);
  }

  async getLikesByBook(bookId: string): Promise<Like[]> {
    return await this.likeRepository.getLikesByBook(bookId);
  }

  async countLikesByBook(bookId: string): Promise<number> {
    return await this.likeRepository.countLikesByBook(bookId);
  }

  async hasUserLikedBook(userId: string, bookId: string): Promise<boolean> {
    const like = await this.likeRepository.getLikeByUserAndBook(userId, bookId);
    return !!like;
  }
}
