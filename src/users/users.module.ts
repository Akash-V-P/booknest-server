import { Module } from '@nestjs/common';
import { UserController } from './users.controller';
import { UserService } from './users.service';
import { UserRepository } from './users.repository';
import { FirebaseModule } from 'src/firebase/firebase.module';
import { BroadcastModule } from 'src/broadcast/broadcast.module';

@Module({
  imports: [FirebaseModule, BroadcastModule],
  controllers: [UserController],
  providers: [UserService, UserRepository],
  exports: [UserService, UserRepository],
})
export class UsersModule {}
