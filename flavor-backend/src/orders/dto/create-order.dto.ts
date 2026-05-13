import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray, IsEnum, IsInt, IsOptional,
  IsPositive, IsString, ValidateNested, ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { DeliveryType } from '@prisma/client';

export class OrderIngredientDto {
  @ApiProperty({ example: 1, description: 'Ingredient ID to add as extra' })
  @IsInt()
  @IsPositive()
  ingredientId: number;
}

export class OrderItemDto {
  @ApiProperty({ example: 1, description: 'Product ID' })
  @IsInt()
  @IsPositive()
  productId: number;

  @ApiProperty({ example: 2, description: 'Quantity of this product' })
  @IsInt()
  @IsPositive()
  quantity: number;

  @ApiPropertyOptional({
    type: [OrderIngredientDto],
    description: 'Extra ingredients to add to this product',
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderIngredientDto)
  ingredients?: OrderIngredientDto[];
}

export class CreateOrderDto {
  @ApiProperty({ enum: DeliveryType, example: DeliveryType.DELIVERY })
  @IsEnum(DeliveryType)
  deliveryType: DeliveryType;

  @ApiPropertyOptional({ example: '123 Main St, Tashkent', description: 'Required when deliveryType is DELIVERY' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ type: [OrderItemDto], description: 'Products with optional extra ingredients' })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
