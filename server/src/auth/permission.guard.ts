import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Request } from 'express'
import { AccessTokenPayload } from './auth.types'
import { REQUIRED_PERMISSION } from './permission.decorator'

type AuthenticatedRequest = Request & { user?: AccessTokenPayload }

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const required = this.reflector.getAllAndOverride<string>(REQUIRED_PERMISSION, [context.getHandler(), context.getClass()])
    if (!required) return true
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>()
    if (!request.user?.permissions?.includes(required)) throw new ForbiddenException('permission denied')
    return true
  }
}
