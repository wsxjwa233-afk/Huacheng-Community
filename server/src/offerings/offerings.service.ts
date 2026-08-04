import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { OfferingType, Prisma, PublicationStatus } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import { CreateOfferingDto, UpdateOfferingDto } from './dto/offering.dto'

@Injectable()
export class OfferingsService {
  constructor(private readonly prisma: PrismaService) {}

  listPublic(type?: OfferingType, category?: string, search?: string) {
    return this.prisma.offering.findMany({
      where: {
        status: PublicationStatus.PUBLISHED,
        ...(type ? { type } : {}),
        ...(category ? { category } : {}),
        ...(search ? { OR: [{ name: { contains: search } }, { description: { contains: search } }] } : {})
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }]
    })
  }

  async getPublic(id: string) {
    const offering = await this.prisma.offering.findFirst({ where: { id, status: PublicationStatus.PUBLISHED } })
    if (!offering) throw new NotFoundException('offering not found')
    return offering
  }

  listAdmin(type?: OfferingType, status?: PublicationStatus, search?: string) {
    return this.prisma.offering.findMany({
      where: {
        ...(type ? { type } : {}),
        ...(status ? { status } : {}),
        ...(search ? { OR: [{ name: { contains: search } }, { description: { contains: search } }] } : {})
      },
      orderBy: { updatedAt: 'desc' }
    })
  }

  create(dto: CreateOfferingDto) {
    return this.prisma.offering.create({
      data: {
        type: dto.type,
        name: dto.name,
        category: dto.category,
        description: dto.description,
        price: dto.price,
        originalPrice: dto.originalPrice,
        coverUrl: dto.coverUrl,
        status: dto.status ?? PublicationStatus.DRAFT
      }
    })
  }

  async update(id: string, dto: UpdateOfferingDto) {
    await this.ensureExists(id)
    return this.prisma.offering.update({ where: { id }, data: this.toUpdateData(dto) })
  }

  async remove(id: string) {
    await this.ensureExists(id)
    const activeOrders = await this.prisma.order.count({ where: { offeringId: id, status: { not: 'CANCELLED' } } })
    if (activeOrders > 0) throw new ForbiddenException('offering has active orders; set it offline instead')
    return this.prisma.offering.delete({ where: { id } })
  }

  private async ensureExists(id: string) {
    const offering = await this.prisma.offering.findUnique({ where: { id } })
    if (!offering) throw new NotFoundException('offering not found')
    return offering
  }

  private toUpdateData(dto: UpdateOfferingDto): Prisma.OfferingUpdateInput {
    return {
      ...(dto.type !== undefined ? { type: dto.type } : {}),
      ...(dto.name !== undefined ? { name: dto.name } : {}),
      ...(dto.category !== undefined ? { category: dto.category } : {}),
      ...(dto.description !== undefined ? { description: dto.description } : {}),
      ...(dto.price !== undefined ? { price: dto.price } : {}),
      ...(dto.originalPrice !== undefined ? { originalPrice: dto.originalPrice } : {}),
      ...(dto.coverUrl !== undefined ? { coverUrl: dto.coverUrl } : {}),
      ...(dto.status !== undefined ? { status: dto.status } : {})
    }
  }
}
