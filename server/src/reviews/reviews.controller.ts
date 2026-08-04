import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { Request } from 'express'
import { AccessTokenPayload } from '../auth/auth.types'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { CreateReviewDto } from './dto/review.dto'
import { ReviewsService } from './reviews.service'

type AuthenticatedRequest = Request & { user: AccessTokenPayload }

@ApiTags('reviews')
@Controller()
export class ReviewsController {
  constructor(private readonly reviews: ReviewsService) {}

  @Get('app/offerings/:offeringId/reviews')
  listForOffering(@Param('offeringId') offeringId: string) {
    return this.reviews.listForOffering(offeringId)
  }

  @Post('app/reviews')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  create(@Req() request: AuthenticatedRequest, @Body() dto: CreateReviewDto) {
    return this.reviews.create(request.user.sub, dto)
  }
}
