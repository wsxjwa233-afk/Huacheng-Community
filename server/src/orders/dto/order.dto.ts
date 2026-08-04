import { IsBoolean, IsDateString, IsEnum, IsOptional, IsString } from 'class-validator'
import { OrderStatus } from '@prisma/client'

export class CreateOrderDto {
  @IsString()
  offeringId!: string

  @IsOptional()
  @IsDateString()
  appointmentDate?: string

  @IsOptional()
  @IsString()
  appointmentTime?: string

  @IsOptional()
  @IsString()
  address?: string

  @IsOptional()
  @IsString()
  contactPhone?: string

  @IsOptional()
  @IsString()
  note?: string
}

export class PaymentActionDto {
  @IsBoolean()
  success!: boolean
}

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus)
  status!: OrderStatus
}
