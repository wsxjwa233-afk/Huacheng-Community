import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { AdminStatus, UserStatus } from '@prisma/client'
import { compare, hash } from 'bcryptjs'
import { SignOptions } from 'jsonwebtoken'
import { PrismaService } from '../prisma/prisma.service'
import { LoginDto, RegisterDto } from './dto/auth.dto'
import { AccessTokenPayload } from './auth.types'

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService
  ) {}

  async register(dto: RegisterDto) {
    if (!dto.username && !dto.phone) {
      throw new ConflictException('username or phone is required')
    }

    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ username: dto.username }, { phone: dto.phone }] }
    })
    if (existing) throw new ConflictException('account already exists')

    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        phone: dto.phone,
        passwordHash: await hash(dto.password, 10),
        nickname: dto.nickname
      }
    })

    return this.createSession({ sub: user.id, type: 'user', username: user.username ?? undefined }, user)
  }

  async loginUser(dto: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ username: dto.account }, { phone: dto.account }] }
    })
    if (!user || !user.passwordHash || !(await compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('invalid account or password')
    }
    if (user.status !== UserStatus.ACTIVE) throw new UnauthorizedException('account is disabled')

    return this.createSession({ sub: user.id, type: 'user', username: user.username ?? undefined }, user)
  }

  async loginAdmin(dto: LoginDto) {
    const admin = await this.prisma.adminUser.findUnique({
      where: { username: dto.account },
      include: { roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } } }
    })
    if (!admin || !(await compare(dto.password, admin.passwordHash))) {
      throw new UnauthorizedException('invalid account or password')
    }
    if (admin.status !== AdminStatus.ACTIVE) throw new UnauthorizedException('account is disabled')

    const roles = admin.roles.map(({ role }) => role.code)
    const permissions = admin.roles.flatMap(({ role }) => role.permissions.map(({ permission }) => permission.code))
    return this.createSession({ sub: admin.id, type: 'admin', username: admin.username, roles, permissions }, admin)
  }

  async getCurrentUser(payload: AccessTokenPayload) {
    if (payload.type === 'admin') {
      return this.prisma.adminUser.findUnique({
        where: { id: payload.sub },
        select: { id: true, username: true, name: true, status: true, roles: { include: { role: true } } }
      })
    }
    return this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, username: true, phone: true, nickname: true, avatarUrl: true, status: true }
    })
  }

  private async createSession(payload: AccessTokenPayload, subject: object) {
    const expiresIn = this.config.get<string>('JWT_EXPIRES_IN', '7d') as SignOptions['expiresIn']
    return {
      accessToken: await this.jwt.signAsync(payload, { expiresIn }),
      subject
    }
  }
}
