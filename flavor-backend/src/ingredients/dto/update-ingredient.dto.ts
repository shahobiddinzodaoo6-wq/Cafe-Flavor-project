import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export class UpdateIngredientDto {
  @ApiPropertyOptional({ example: 'Double Cheese' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 2.0 })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  price?: number;
}
