import { Module } from '@nestjs/common';
import { PurchaseController } from './purchases.controller';
import { PurchaseService } from './purchases.service';
import { PurchaseRepository } from './purchases.repository';
import { FirebaseModule } from 'src/firebase/firebase.module';

@Module({
  imports: [FirebaseModule],
  controllers: [PurchaseController],
  providers: [PurchaseService, PurchaseRepository],
  exports: [PurchaseService, PurchaseRepository],
})
export class PurchaseModule {}
