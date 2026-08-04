import { IsArray, IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class CreateReviewDto {
  @IsString()
  orderId!: string

  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number

  @IsString()
  content!: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[]
}
