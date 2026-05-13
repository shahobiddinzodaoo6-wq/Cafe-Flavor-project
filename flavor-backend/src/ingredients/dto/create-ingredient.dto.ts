import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateIngredientDto {
  @ApiProperty({ example: 'Extra Cheese', description: 'Ingredient name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 1.5, description: 'Additional price for this ingredient' })
  @IsNumber()
  @IsPositive()
  price: number;
}
