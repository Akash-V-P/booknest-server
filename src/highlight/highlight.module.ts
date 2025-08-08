import { Module } from '@nestjs/common';
import { HighlightController } from './highlight.controller';
import { HighlightService } from './highlight.service';
import { HighlightRepository } from './highlight.repository';
import { FirebaseModule } from 'src/firebase/firebase.module';

@Module({
  imports: [FirebaseModule],
  controllers: [HighlightController],
  providers: [HighlightService, HighlightRepository],
  exports: [HighlightService, HighlightRepository],
})
export class HighlightModule {}
