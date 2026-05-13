import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateCategoryDto {
  @ApiPropertyOptional({ example: 'Pizzas', description: 'Updated category name' })
  @IsOptional()
  @IsString()
  name?: string;
}
