import { IsString } from 'class-validator';

export class followDto {
  @IsString()
  followerUid: string;

  @IsString()
  followeeUid: string;
}
