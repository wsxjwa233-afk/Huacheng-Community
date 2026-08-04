import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common'
import { Request } from 'express'
import { AccessTokenPayload } from './auth.types'
import { JwtAuthGuard } from './jwt-auth.guard'

type AuthenticatedRequest = Request & { user?: AccessTokenPayload }

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(private readonly jwtAuth: JwtAuthGuard) {}

  async canActivate(context: ExecutionContext) {
    await this.jwtAuth.canActivate(context)
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    if (request.user?.type !== 'admin') throw new ForbiddenException('admin access required')
    return true
  }
}
