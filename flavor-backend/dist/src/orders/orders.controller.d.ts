import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import type { RequestUser } from '../auth/strategies/jwt.strategy';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            name: string;
            phone: string;
            id: number;
        };
        items: ({
            product: {
                description: string | null;
                name: string;
                id: number;
                price: number;
                imageUrl: string | null;
                categoryId: number;
            };
            ingredients: ({
                ingredient: {
                    name: string;
                    id: number;
                    price: number;
                };
            } & {
                id: number;
                ingredientId: number;
                orderItemId: number;
            })[];
        } & {
            id: number;
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        address: string | null;
        id: number;
        status: import("@prisma/client").$Enums.OrderStatus;
        deliveryType: import("@prisma/client").$Enums.DeliveryType;
        userId: number;
        totalAmount: number;
        createdAt: Date;
    })[]>;
    findMyOrders(user: RequestUser): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            name: string;
            phone: string;
            id: number;
        };
        items: ({
            product: {
                description: string | null;
                name: string;
                id: number;
                price: number;
                imageUrl: string | null;
                categoryId: number;
            };
            ingredients: ({
                ingredient: {
                    name: string;
                    id: number;
                    price: number;
                };
            } & {
                id: number;
                ingredientId: number;
                orderItemId: number;
            })[];
        } & {
            id: number;
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        address: string | null;
        id: number;
        status: import("@prisma/client").$Enums.OrderStatus;
        deliveryType: import("@prisma/client").$Enums.DeliveryType;
        userId: number;
        totalAmount: number;
        createdAt: Date;
    })[]>;
    findOne(id: number, user: RequestUser): Promise<{
        user: {
            name: string;
            phone: string;
            id: number;
        };
        items: ({
            product: {
                description: string | null;
                name: string;
                id: number;
                price: number;
                imageUrl: string | null;
                categoryId: number;
            };
            ingredients: ({
                ingredient: {
                    name: string;
                    id: number;
                    price: number;
                };
            } & {
                id: number;
                ingredientId: number;
                orderItemId: number;
            })[];
        } & {
            id: number;
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        address: string | null;
        id: number;
        status: import("@prisma/client").$Enums.OrderStatus;
        deliveryType: import("@prisma/client").$Enums.DeliveryType;
        userId: number;
        totalAmount: number;
        createdAt: Date;
    }>;
    create(dto: CreateOrderDto, user: RequestUser): Promise<{
        user: {
            name: string;
            phone: string;
            id: number;
        };
        items: ({
            product: {
                description: string | null;
                name: string;
                id: number;
                price: number;
                imageUrl: string | null;
                categoryId: number;
            };
            ingredients: ({
                ingredient: {
                    name: string;
                    id: number;
                    price: number;
                };
            } & {
                id: number;
                ingredientId: number;
                orderItemId: number;
            })[];
        } & {
            id: number;
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        address: string | null;
        id: number;
        status: import("@prisma/client").$Enums.OrderStatus;
        deliveryType: import("@prisma/client").$Enums.DeliveryType;
        userId: number;
        totalAmount: number;
        createdAt: Date;
    }>;
    updateStatus(id: number, dto: UpdateOrderStatusDto): Promise<{
        user: {
            name: string;
            phone: string;
            id: number;
        };
        items: ({
            product: {
                description: string | null;
                name: string;
                id: number;
                price: number;
                imageUrl: string | null;
                categoryId: number;
            };
            ingredients: ({
                ingredient: {
                    name: string;
                    id: number;
                    price: number;
                };
            } & {
                id: number;
                ingredientId: number;
                orderItemId: number;
            })[];
        } & {
            id: number;
            price: number;
            productId: number;
            quantity: number;
            orderId: number;
        })[];
    } & {
        address: string | null;
        id: number;
        status: import("@prisma/client").$Enums.OrderStatus;
        deliveryType: import("@prisma/client").$Enums.DeliveryType;
        userId: number;
        totalAmount: number;
        createdAt: Date;
    }>;
}
