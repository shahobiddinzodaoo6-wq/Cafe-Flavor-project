import { PrismaService } from '../prisma/prisma.service';
import { OrdersGateway } from './orders.gateway';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { RequestUser } from '../auth/strategies/jwt.strategy';
export declare class OrdersService {
    private readonly prisma;
    private readonly gateway;
    constructor(prisma: PrismaService, gateway: OrdersGateway);
    private readonly orderInclude;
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
    findByUser(userId: number): import("@prisma/client").Prisma.PrismaPromise<({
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
    findOne(id: number, requestingUser?: RequestUser): Promise<{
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
    create(dto: CreateOrderDto, userId: number): Promise<{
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
