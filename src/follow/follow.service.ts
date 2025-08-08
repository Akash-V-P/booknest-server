import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { FollowRepository } from './follow.repository';
import { followDto } from './dto/follow.dto';
import { FollowerResponseDTO } from './dto/getFollowersDto';
import { FollowingResponseDTO } from './dto/getFollowingDto';

@Injectable()
export class FollowService {
  constructor(private readonly repository: FollowRepository) {}

  async followUser(dto: followDto): Promise<void> {
    const { followerUid, followeeUid } = dto;
    if (followerUid === followeeUid) {
      throw new BadRequestException('you cannot follow yourself');
    }

    const isAlreadyFollowing = await this.repository.isFollowing(
      followerUid,
      followeeUid,
    );
    if (isAlreadyFollowing) {
      throw new ConflictException('you are already following the user');
    }

    return await this.repository.followUser(dto);
  }

  async unfollowUser(dto: followDto): Promise<void> {
    const { followerUid, followeeUid } = dto;

    const isAlreadyFollowing = await this.repository.isFollowing(
      followerUid,
      followeeUid,
    );

    if (!isAlreadyFollowing) {
      throw new ConflictException('you are not following the user');
    }

    return await this.repository.unfollowUser(dto);
  }

  async getFollowers(userId: string): Promise<FollowerResponseDTO[]> {
    return await this.repository.getFollowers(userId);
  }

  async getFollowing(userId: string): Promise<FollowingResponseDTO[]> {
    return await this.repository.getFollowing(userId);
  }

  async getFollowingCount(userId: string): Promise<number> {
    return await this.repository.getFollowingCount(userId);
  }

  async getFollowerCount(userId: string): Promise<number> {
    return await this.repository.getFollowerCount(userId);
  }

  async isFollowing(userId: string, targetUserId: string): Promise<boolean> {
    return await this.repository.isFollowing(userId, targetUserId);
  }
}
