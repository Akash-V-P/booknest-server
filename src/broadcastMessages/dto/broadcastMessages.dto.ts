import { IsString, IsNotEmpty, IsOptional, IsIn } from 'class-validator';

export class CreateBroadcastMessageDto {
  @IsString()
  @IsNotEmpty()
  broadcastId: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsIn(['text', 'image', 'video', 'other'])
  messageType: 'text' | 'image' | 'video' | 'other';

  // @IsString()
  // @IsNotEmpty()
  // senderId: string;

  // @IsString()
  // @IsNotEmpty()
  // senderUserName: string;

  // @IsString()
  // @IsNotEmpty()
  // senderProfilePicture: string;
}

export class UpdateBroadcastMessageDto {
  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  @IsIn(['text', 'image', 'video', 'other'])
  messageType?: string;
}
