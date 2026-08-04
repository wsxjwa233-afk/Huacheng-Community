import { Controller, Delete, Get, Param, Patch, Post, Query, Body, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { OfferingType, PublicationStatus } from '@prisma/client'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { AdminAuthGuard } from '../auth/admin-auth.guard'
import { PermissionGuard } from '../auth/permission.guard'
import { RequirePermission } from '../auth/permission.decorator'
import { CreateOfferingDto, UpdateOfferingDto } from './dto/offering.dto'
import { OfferingsService } from './offerings.service'

@ApiTags('offerings')
@Controller()
export class OfferingsController {
  constructor(private readonly offerings: OfferingsService) {}

  @Get('app/offerings')
  listPublic(@Query('type') type?: OfferingType, @Query('category') category?: string, @Query('search') search?: string) {
    return this.offerings.listPublic(type, category, search)
  }

  @Get('app/offerings/:id')
  getPublic(@Param('id') id: string) {
    return this.offerings.getPublic(id)
  }

  @Get('admin/offerings')
  @ApiBearerAuth()
  @UseGuards(AdminAuthGuard, PermissionGuard)
  @RequirePermission('offerings:manage')
  listAdmin(@Query('type') type?: OfferingType, @Query('status') status?: PublicationStatus, @Query('search') search?: string) {
    return this.offerings.listAdmin(type, status, search)
  }

  @Post('admin/offerings')
  @ApiBearerAuth()
  @UseGuards(AdminAuthGuard, PermissionGuard)
  @RequirePermission('offerings:manage')
  create(@Body() dto: CreateOfferingDto) {
    return this.offerings.create(dto)
  }

  @Patch('admin/offerings/:id')
  @ApiBearerAuth()
  @UseGuards(AdminAuthGuard, PermissionGuard)
  @RequirePermission('offerings:manage')
  update(@Param('id') id: string, @Body() dto: UpdateOfferingDto) {
    return this.offerings.update(id, dto)
  }

  @Delete('admin/offerings/:id')
  @ApiBearerAuth()
  @UseGuards(AdminAuthGuard, PermissionGuard)
  @RequirePermission('offerings:manage')
  remove(@Param('id') id: string) {
    return this.offerings.remove(id)
  }
}
