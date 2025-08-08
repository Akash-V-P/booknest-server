import { IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateBroadcastDto {
  @IsString()
  authorId: string; // Firebase UID

  @IsString()
  authorName: string;

  @IsString()
  authorProfilePicture: string;

  @IsString()
  description: string;

  @IsString()
  title: string;

  @IsBoolean()
  @IsOptional()
  isMessagingEnabled?: boolean; // Default can be true if not passed
}

export class UpdateBroadcastDto {
  @IsOptional()
  @IsString()
  authorName?: string;

  @IsOptional()
  @IsString()
  authorProfilePicture?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsBoolean()
  isMessagingEnabled?: boolean;
}
