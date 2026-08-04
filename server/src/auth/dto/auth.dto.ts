import { IsOptional, IsString, MinLength } from 'class-validator'

export class RegisterDto {
  @IsOptional()
  @IsString()
  username?: string

  @IsOptional()
  @IsString()
  phone?: string

  @IsString()
  @MinLength(6)
  password!: string

  @IsString()
  @MinLength(1)
  nickname!: string
}

export class LoginDto {
  @IsString()
  account!: string

  @IsString()
  password!: string
}
