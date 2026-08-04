import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { OrderStatus, PaymentStatus, PublicationStatus } from '@prisma/client'
import { randomInt } from 'crypto'
import { PrismaService } from '../prisma/prisma.service'
import { CreateOrderDto, PaymentActionDto, UpdateOrderStatusDto } from './dto/order.dto'

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  listForUser(userId: string, status?: OrderStatus) {
    return this.prisma.order.findMany({
      where: { userId, ...(status ? { status } : {}) },
      include: { offering: true, payment: true, review: true },
      orderBy: { createdAt: 'desc' }
    })
  }

  async getForUser(userId: string, id: string) {
    const order = await this.prisma.order.findFirst({
      where: { id, userId },
      include: { offering: true, payment: true, review: true }
    })
    if (!order) throw new NotFoundException('order not found')
    return order
  }

  async create(userId: string, dto: CreateOrderDto) {
    const offering = await this.prisma.offering.findFirst({ where: { id: dto.offeringId, status: PublicationStatus.PUBLISHED } })
    if (!offering) throw new BadRequestException('offering is unavailable')

    const orderNo = `HT${Date.now()}${randomInt(100, 999)}`
    const paymentNo = `P${Date.now()}${randomInt(100, 999)}`
    return this.prisma.order.create({
      data: {
        orderNo,
        userId,
        offeringId: offering.id,
        amount: offering.price,
        appointmentDate: dto.appointmentDate ? new Date(dto.appointmentDate) : undefined,
        appointmentTime: dto.appointmentTime,
        address: dto.address,
        contactPhone: dto.contactPhone,
        note: dto.note,
        payment: { create: { paymentNo, amount: offering.price } }
      },
      include: { offering: true, payment: true }
    })
  }

  async pay(userId: string, id: string, dto: PaymentActionDto) {
    const order = await this.getForUser(userId, id)
    if (order.status !== OrderStatus.PENDING_PAYMENT && order.status !== OrderStatus.PAYMENT_FAILED) {
      throw new BadRequestException('order is not payable')
    }

    const nextStatus = dto.success ? OrderStatus.PENDING_SERVICE : OrderStatus.PAYMENT_FAILED
    const nextPaymentStatus = dto.success ? PaymentStatus.PAID : PaymentStatus.FAILED
    return this.prisma.$transaction(async (tx) => {
      await tx.payment.update({
        where: { orderId: order.id },
        data: {
          status: nextPaymentStatus,
          transactionNo: dto.success ? `MOCK${Date.now()}` : null,
          failureReason: dto.success ? null : 'mock payment declined',
          paidAt: dto.success ? new Date() : null
        }
      })
      return tx.order.update({
        where: { id: order.id },
        data: { status: nextStatus, paymentStatus: nextPaymentStatus },
        include: { offering: true, payment: true }
      })
    })
  }

  async cancel(userId: string, id: string) {
    const order = await this.getForUser(userId, id)
    const cancellableStatuses: OrderStatus[] = [OrderStatus.PENDING_PAYMENT, OrderStatus.PAYMENT_FAILED, OrderStatus.PENDING_SERVICE]
    if (!cancellableStatuses.includes(order.status)) {
      throw new BadRequestException('order cannot be cancelled')
    }

    return this.prisma.$transaction(async (tx) => {
      if (order.paymentStatus === PaymentStatus.PAID) {
        await tx.payment.update({ where: { orderId: order.id }, data: { status: PaymentStatus.REFUNDED } })
      }
      return tx.order.update({
        where: { id: order.id },
        data: { status: OrderStatus.CANCELLED, paymentStatus: order.paymentStatus === PaymentStatus.PAID ? PaymentStatus.REFUNDED : order.paymentStatus },
        include: { offering: true, payment: true }
      })
    })
  }

  async completeService(userId: string, id: string) {
    const order = await this.getForUser(userId, id)
    if (order.status !== OrderStatus.IN_SERVICE) throw new BadRequestException('order is not in service')
    return this.prisma.order.update({ where: { id }, data: { status: OrderStatus.PENDING_REVIEW }, include: { offering: true } })
  }

  listAdmin(status?: OrderStatus, search?: string) {
    return this.prisma.order.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(search ? { OR: [{ orderNo: { contains: search } }, { user: { nickname: { contains: search } } }] } : {})
      },
      include: { user: true, offering: true, payment: true, review: true },
      orderBy: { createdAt: 'desc' }
    })
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto) {
    const order = await this.prisma.order.findUnique({ where: { id } })
    if (!order) throw new NotFoundException('order not found')
    this.assertTransition(order.status, dto.status)

    return this.prisma.order.update({
      where: { id },
      data: { status: dto.status },
      include: { user: true, offering: true, payment: true }
    })
  }

  private assertTransition(current: OrderStatus, next: OrderStatus) {
    const allowed: Record<OrderStatus, OrderStatus[]> = {
      PENDING_PAYMENT: [OrderStatus.PAYMENT_FAILED, OrderStatus.PENDING_SERVICE, OrderStatus.CANCELLED],
      PAYMENT_FAILED: [OrderStatus.PENDING_PAYMENT, OrderStatus.CANCELLED],
      PENDING_SERVICE: [OrderStatus.IN_SERVICE, OrderStatus.CANCELLED],
      IN_SERVICE: [OrderStatus.PENDING_REVIEW],
      PENDING_REVIEW: [OrderStatus.COMPLETED],
      COMPLETED: [],
      CANCELLED: []
    }
    if (!allowed[current].includes(next)) throw new ForbiddenException(`invalid order transition: ${current} -> ${next}`)
  }
}
