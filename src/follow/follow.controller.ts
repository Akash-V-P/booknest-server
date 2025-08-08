import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FollowService } from './follow.service';
import { followDto } from './dto/follow.dto';
import { FollowerResponseDTO } from './dto/getFollowersDto';
import { FollowingResponseDTO } from './dto/getFollowingDto';

@Controller('follow')
export class FollowController {
  constructor(private readonly followService: FollowService) {}

  @Post()
  async followUser(@Body() dto: followDto): Promise<void> {
    return this.followService.followUser(dto);
  }

  @Post('/unfollow')
  async unfollowUser(@Body() dto: followDto): Promise<void> {
    return this.followService.unfollowUser(dto);
  }

  @Get('/followers/:userId')
  async getFollowers(
    @Param('userId') id: string,
  ): Promise<FollowerResponseDTO[]> {
    return this.followService.getFollowers(id);
  }

  @Get('/following/:userId')
  async getFollowing(
    @Param('userId') id: string,
  ): Promise<FollowingResponseDTO[]> {
    return this.followService.getFollowing(id);
  }

  @Get('/followers/:userId/count')
  async getFollowersCount(@Param('userId') id: string): Promise<number> {
    return this.followService.getFollowerCount(id);
  }

  @Get('following/:userId/count')
  async getFollwingCount(@Param('userId') id: string): Promise<number> {
    return this.followService.getFollowingCount(id);
  }

  @Get('/isFollowing')
  async isFollowing(
    @Body() userId: string,
    targetUserId: string,
  ): Promise<boolean> {
    return this.followService.isFollowing(userId, targetUserId);
  }
}
