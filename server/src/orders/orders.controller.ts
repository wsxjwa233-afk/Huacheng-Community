import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { OrderStatus } from '@prisma/client'
import { Request } from 'express'
import { AccessTokenPayload } from '../auth/auth.types'
import { AdminAuthGuard } from '../auth/admin-auth.guard'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { PermissionGuard } from '../auth/permission.guard'
import { RequirePermission } from '../auth/permission.decorator'
import { CreateOrderDto, PaymentActionDto, UpdateOrderStatusDto } from './dto/order.dto'
import { OrdersService } from './orders.service'

type AuthenticatedRequest = Request & { user: AccessTokenPayload }

@ApiTags('orders')
@Controller()
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get('app/orders')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  list(@Req() request: AuthenticatedRequest, @Query('status') status?: OrderStatus) {
    return this.orders.listForUser(request.user.sub, status)
  }

  @Get('app/orders/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  detail(@Req() request: AuthenticatedRequest, @Param('id') id: string) {
    return this.orders.getForUser(request.user.sub, id)
  }

  @Post('app/orders')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  create(@Req() request: AuthenticatedRequest, @Body() dto: CreateOrderDto) {
    return this.orders.create(request.user.sub, dto)
  }

  @Post('app/orders/:id/pay')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  pay(@Req() request: AuthenticatedRequest, @Param('id') id: string, @Body() dto: PaymentActionDto) {
    return this.orders.pay(request.user.sub, id, dto)
  }

  @Post('app/orders/:id/cancel')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  cancel(@Req() request: AuthenticatedRequest, @Param('id') id: string) {
    return this.orders.cancel(request.user.sub, id)
  }

  @Post('app/orders/:id/complete')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  complete(@Req() request: AuthenticatedRequest, @Param('id') id: string) {
    return this.orders.completeService(request.user.sub, id)
  }

  @Get('admin/orders')
  @ApiBearerAuth()
  @UseGuards(AdminAuthGuard, PermissionGuard)
  @RequirePermission('orders:manage')
  adminList(@Query('status') status?: OrderStatus, @Query('search') search?: string) {
    return this.orders.listAdmin(status, search)
  }

  @Patch('admin/orders/:id/status')
  @ApiBearerAuth()
  @UseGuards(AdminAuthGuard, PermissionGuard)
  @RequirePermission('orders:manage')
  adminUpdateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.orders.updateStatus(id, dto)
  }
}
