import { Module } from '@nestjs/common';
import { LikeController } from './likes.controller';
import { LikeService } from './likes.service';
import { LikeRepository } from './likes.repository';
import { FirebaseModule } from 'src/firebase/firebase.module';

@Module({
  imports: [FirebaseModule],
  controllers: [LikeController],
  providers: [LikeService, LikeRepository],
  exports: [LikeService, LikeRepository],
})
export class LikeModule {}
