import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module'
import { OfferingsController } from './offerings.controller'
import { OfferingsService } from './offerings.service'

@Module({
  imports: [AuthModule],
  controllers: [OfferingsController],
  providers: [OfferingsService]
})
export class OfferingsModule {}
