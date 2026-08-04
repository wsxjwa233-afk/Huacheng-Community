import { OfferingType, PublicationStatus } from '@prisma/client'
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator'

export class CreateOfferingDto {
  @IsEnum(OfferingType)
  type!: OfferingType

  @IsString()
  name!: string

  @IsString()
  category!: string

  @IsString()
  description!: string

  @IsNumber()
  @Min(0)
  price!: number

  @IsOptional()
  @IsNumber()
  @Min(0)
  originalPrice?: number

  @IsOptional()
  @IsString()
  coverUrl?: string

  @IsOptional()
  @IsEnum(PublicationStatus)
  status?: PublicationStatus
}

export class UpdateOfferingDto {
  @IsOptional()
  @IsEnum(OfferingType)
  type?: OfferingType

  @IsOptional()
  @IsString()
  name?: string

  @IsOptional()
  @IsString()
  category?: string

  @IsOptional()
  @IsString()
  description?: string

  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number

  @IsOptional()
  @IsNumber()
  @Min(0)
  originalPrice?: number

  @IsOptional()
  @IsString()
  coverUrl?: string

  @IsOptional()
  @IsEnum(PublicationStatus)
  status?: PublicationStatus
}
