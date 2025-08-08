import { Module } from '@nestjs/common';
import { BroadcastMessagesController } from './broadcastMessages.controller';
import { BroadcastMessagesService } from './broadcastMessages.service';
import { BroadcastMessagesRepository } from './broadcastMessages.repository';
import { FirebaseModule } from 'src/firebase/firebase.module';

@Module({
  imports: [FirebaseModule],
  controllers: [BroadcastMessagesController],
  providers: [BroadcastMessagesService, BroadcastMessagesRepository],
  exports: [BroadcastMessagesService, BroadcastMessagesRepository],
})
export class BroadcastMessagesModule {}
