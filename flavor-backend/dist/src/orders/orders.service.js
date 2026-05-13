"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const orders_gateway_1 = require("./orders.gateway");
let OrdersService = class OrdersService {
    prisma;
    gateway;
    constructor(prisma, gateway) {
        this.prisma = prisma;
        this.gateway = gateway;
    }
    orderInclude = {
        user: { select: { id: true, name: true, phone: true } },
        items: {
            include: {
                product: true,
                ingredients: { include: { ingredient: true } },
            },
        },
    };
    findAll() {
        return this.prisma.order.findMany({
            include: this.orderInclude,
            orderBy: { createdAt: 'desc' },
        });
    }
    findByUser(userId) {
        return this.prisma.order.findMany({
            where: { userId },
            include: this.orderInclude,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id, requestingUser) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: this.orderInclude,
        });
        if (!order)
            throw new common_1.NotFoundException(`Order #${id} not found`);
        if (requestingUser && requestingUser.role !== client_1.UserRole.ADMIN) {
            if (order.userId !== requestingUser.id) {
                throw new common_1.ForbiddenException('You can only view your own orders');
            }
        }
        return order;
    }
    async create(dto, userId) {
        if (dto.deliveryType === client_1.DeliveryType.DELIVERY && !dto.address) {
            throw new common_1.BadRequestException('Address is required for DELIVERY orders');
        }
        const productIds = dto.items.map((i) => i.productId);
        const ingredientIds = dto.items.flatMap((i) => i.ingredients?.map((ing) => ing.ingredientId) ?? []);
        const [products, ingredients] = await Promise.all([
            this.prisma.product.findMany({ where: { id: { in: productIds } } }),
            ingredientIds.length
                ? this.prisma.ingredient.findMany({ where: { id: { in: ingredientIds } } })
                : Promise.resolve([]),
        ]);
        if (products.length !== new Set(productIds).size) {
            throw new common_1.NotFoundException('One or more products not found');
        }
        const productMap = new Map(products.map((p) => [p.id, p]));
        const ingredientMap = new Map(ingredients.map((i) => [i.id, i]));
        let totalAmount = 0;
        const orderItemsData = dto.items.map((item) => {
            const product = productMap.get(item.productId);
            const ingredientsForItem = item.ingredients ?? [];
            const extraCost = ingredientsForItem.reduce((sum, ing) => {
                const ingredient = ingredientMap.get(ing.ingredientId);
                if (!ingredient)
                    throw new common_1.NotFoundException(`Ingredient #${ing.ingredientId} not found`);
                return sum + ingredient.price;
            }, 0);
            totalAmount += (product.price + extraCost) * item.quantity;
            return {
                productId: item.productId,
                quantity: item.quantity,
                price: product.price + extraCost,
                ingredients: {
                    create: ingredientsForItem.map((ing) => ({ ingredientId: ing.ingredientId })),
                },
            };
        });
        const order = await this.prisma.order.create({
            data: {
                userId,
                deliveryType: dto.deliveryType,
                address: dto.address,
                totalAmount: Math.round(totalAmount * 100) / 100,
                items: { create: orderItemsData },
            },
            include: this.orderInclude,
        });
        this.gateway.emitNewOrder(order);
        return order;
    }
    async updateStatus(id, dto) {
        await this.findOne(id);
        const updated = await this.prisma.order.update({
            where: { id },
            data: { status: dto.status },
            include: this.orderInclude,
        });
        this.gateway.emitOrderStatusUpdate(updated);
        return updated;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        orders_gateway_1.OrdersGateway])
], OrdersService);
//# sourceMappingURL=orders.service.js.map