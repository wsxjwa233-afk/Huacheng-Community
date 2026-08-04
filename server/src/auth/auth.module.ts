import { Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'
import { SignOptions } from 'jsonwebtoken'
import { AuthController } from './auth.controller'
import { AuthService } from './auth.service'
import { AdminAuthGuard } from './admin-auth.guard'
import { JwtAuthGuard } from './jwt-auth.guard'
import { PermissionGuard } from './permission.guard'

@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET', 'development-only-secret'),
        signOptions: { expiresIn: config.get<string>('JWT_EXPIRES_IN', '7d') as SignOptions['expiresIn'] }
      })
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, AdminAuthGuard, PermissionGuard],
  exports: [AuthService, JwtAuthGuard, AdminAuthGuard, PermissionGuard, JwtModule]
})
export class AuthModule {}
