import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Burgers', description: 'Category name' })
  @IsString()
  @IsNotEmpty()
  name: string;
}
