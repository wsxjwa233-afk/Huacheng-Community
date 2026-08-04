import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Request } from 'express'
import { AccessTokenPayload } from './auth.types'

type AuthenticatedRequest = Request & { user?: AccessTokenPayload }

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    const token = request.headers.authorization?.replace(/^Bearer\s+/i, '')
    if (!token) throw new UnauthorizedException('missing access token')

    try {
      request.user = await this.jwt.verifyAsync<AccessTokenPayload>(token)
      return true
    } catch {
      throw new UnauthorizedException('invalid access token')
    }
  }
}
