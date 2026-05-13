import {
  Injectable, NotFoundException, BadRequestException, ForbiddenException,
} from '@nestjs/common';
import { UserRole, DeliveryType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OrdersGateway } from './orders.gateway';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { RequestUser } from '../auth/strategies/jwt.strategy';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: OrdersGateway,
  ) {}

  private readonly orderInclude = {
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

  findByUser(userId: number) {
    return this.prisma.order.findMany({
      where: { userId },
      include: this.orderInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number, requestingUser?: RequestUser) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: this.orderInclude,
    });
    if (!order) throw new NotFoundException(`Order #${id} not found`);

    if (requestingUser && requestingUser.role !== UserRole.ADMIN) {
      if (order.userId !== requestingUser.id) {
        throw new ForbiddenException('You can only view your own orders');
      }
    }

    return order;
  }

  async create(dto: CreateOrderDto, userId: number) {
    if (dto.deliveryType === DeliveryType.DELIVERY && !dto.address) {
      throw new BadRequestException('Address is required for DELIVERY orders');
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
      throw new NotFoundException('One or more products not found');
    }

    const productMap = new Map(products.map((p) => [p.id, p] as [number, typeof p]));
    const ingredientMap = new Map(ingredients.map((i) => [i.id, i] as [number, typeof i]));

    let totalAmount = 0;

    const orderItemsData = dto.items.map((item) => {
      const product = productMap.get(item.productId)!;
      const ingredientsForItem = item.ingredients ?? [];

      const extraCost = ingredientsForItem.reduce((sum, ing) => {
        const ingredient = ingredientMap.get(ing.ingredientId);
        if (!ingredient) throw new NotFoundException(`Ingredient #${ing.ingredientId} not found`);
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

  async updateStatus(id: number, dto: UpdateOrderStatusDto) {
    await this.findOne(id);
    const updated = await this.prisma.order.update({
      where: { id },
      data: { status: dto.status },
      include: this.orderInclude,
    });
    this.gateway.emitOrderStatusUpdate(updated);
    return updated;
  }
}
