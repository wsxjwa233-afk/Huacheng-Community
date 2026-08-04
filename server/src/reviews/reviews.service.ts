import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { OrderStatus, Prisma } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import { CreateReviewDto } from './dto/review.dto'

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateReviewDto) {
    const order = await this.prisma.order.findFirst({ where: { id: dto.orderId, userId }, include: { review: true } })
    if (!order) throw new NotFoundException('order not found')
    if (order.status !== OrderStatus.PENDING_REVIEW) throw new BadRequestException('order is not ready for review')
    if (order.review) throw new BadRequestException('order has already been reviewed')

    return this.prisma.$transaction(async (tx) => {
      const review = await tx.review.create({
        data: {
          orderId: order.id,
          userId,
          offeringId: order.offeringId,
          rating: dto.rating,
          content: dto.content,
          images: dto.images as Prisma.InputJsonValue | undefined
        }
      })
      await tx.order.update({ where: { id: order.id }, data: { status: OrderStatus.COMPLETED } })
      return review
    })
  }

  listForOffering(offeringId: string) {
    return this.prisma.review.findMany({
      where: { offeringId },
      select: { id: true, rating: true, content: true, images: true, createdAt: true, user: { select: { nickname: true, avatarUrl: true } } },
      orderBy: { createdAt: 'desc' }
    })
  }
}
