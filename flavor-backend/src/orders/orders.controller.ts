import {
  Controller, Get, Post, Patch,
  Param, Body, ParseIntPipe, UseGuards,
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiResponse, ApiParam,
  ApiBearerAuth, ApiUnauthorizedResponse, ApiForbiddenResponse,
} from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { RequestUser } from '../auth/strategies/jwt.strategy';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ description: 'Missing or invalid JWT token' })
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Get all orders (Admin only)' })
  @ApiResponse({ status: 200, description: 'List of all orders with full details' })
  @ApiForbiddenResponse({ description: 'Requires ADMIN role' })
  findAll() {
    return this.ordersService.findAll();
  }

  @Get('my')
  @ApiOperation({ summary: 'Get current user\'s orders (Any authenticated user)' })
  @ApiResponse({ status: 200, description: 'List of orders belonging to the authenticated user' })
  findMyOrders(@CurrentUser() user: RequestUser) {
    return this.ordersService.findByUser(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID — Admin sees any, Client sees own only' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Order details' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  @ApiForbiddenResponse({ description: 'Order belongs to a different user' })
  findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: RequestUser) {
    return this.ordersService.findOne(id, user);
  }

  @Post()
  @ApiOperation({ summary: 'Place a new order (Any authenticated user) — userId taken from JWT' })
  @ApiResponse({
    status: 201,
    description: 'Order placed. totalAmount is auto-calculated. WebSocket "admin-orders" event fired.',
  })
  @ApiResponse({ status: 400, description: 'Address required for DELIVERY orders' })
  @ApiResponse({ status: 404, description: 'Product or ingredient not found' })
  create(@Body() dto: CreateOrderDto, @CurrentUser() user: RequestUser) {
    return this.ordersService.create(dto, user.id);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update order status (Admin only) — PENDING → PREPARING → READY → DELIVERED' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Status updated. WebSocket "order-status-updated" event fired.' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  @ApiForbiddenResponse({ description: 'Requires ADMIN role' })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, dto);
  }
}
