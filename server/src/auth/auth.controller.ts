import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { Request } from 'express'
import { AuthService } from './auth.service'
import { AccessTokenPayload } from './auth.types'
import { RegisterDto, LoginDto } from './dto/auth.dto'
import { JwtAuthGuard } from './jwt-auth.guard'

type AuthenticatedRequest = Request & { user: AccessTokenPayload }

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto)
  }

  @Post('user/login')
  loginUser(@Body() dto: LoginDto) {
    return this.auth.loginUser(dto)
  }

  @Post('admin/login')
  loginAdmin(@Body() dto: LoginDto) {
    return this.auth.loginAdmin(dto)
  }

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  me(@Req() request: AuthenticatedRequest) {
    return this.auth.getCurrentUser(request.user)
  }
}
