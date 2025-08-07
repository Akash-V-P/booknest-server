import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';
import { BroadcastService } from './broadcast/broadcast.service';
import { BroadcastModule } from './broadcast/broadcast.module';
import { BroadcastMessagesModule } from './broadcastMessages/broadcastMessages.module';
import { FollowModule } from './follow/follow.module';
import { CommentModule } from './comment/comment.module';
import { LikeModule } from './likes/likes.module';
import { PurchaseModule } from './purchases/purchases.module';
import { HighlightModule } from './highlight/highlight.module';
import { BooksService } from './books/books.service';
import { UserService } from './users/users.service';
import { BroadcastMessagesService } from './broadcastMessages/broadcastMessages.service';
import { FollowService } from './follow/follow.service';
import { CommentService } from './comment/comment.service';
import { LikeService } from './likes/likes.service';
import { PurchaseService } from './purchases/purchases.service';
import { HighlightService } from './highlight/highlight.service';
import { FirebaseModule } from './firebase/firebase.module';

@Module({
  imports: [
    FirebaseModule,
    UsersModule,
    BooksModule,
    BroadcastModule,
    BroadcastMessagesModule,
    FollowModule,
    CommentModule,
    LikeModule,
    PurchaseModule,
    HighlightModule,
  ],
  controllers: [],
  providers: [
    BroadcastService,
    UserService,
    BooksService,
    BroadcastMessagesService,
    FollowService,
    CommentService,
    LikeService,
    PurchaseService,
    HighlightService,
  ],
})
export class AppModule {}
