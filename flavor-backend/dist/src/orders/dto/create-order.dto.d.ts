import { DeliveryType } from '@prisma/client';
export declare class OrderIngredientDto {
    ingredientId: number;
}
export declare class OrderItemDto {
    productId: number;
    quantity: number;
    ingredients?: OrderIngredientDto[];
}
export declare class CreateOrderDto {
    deliveryType: DeliveryType;
    address?: string;
    items: OrderItemDto[];
}
