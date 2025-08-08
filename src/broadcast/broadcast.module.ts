import { Module } from '@nestjs/common';
import { BroadcastController } from './broadcast.controller';
import { BroadcastService } from './broadcast.service';
import { BroadcastRepository } from './broadcast.repository';
import { FirebaseModule } from 'src/firebase/firebase.module';

@Module({
  imports: [FirebaseModule],
  controllers: [BroadcastController],
  providers: [BroadcastService, BroadcastRepository],
  exports: [BroadcastService, BroadcastRepository],
})
export class BroadcastModule {}
