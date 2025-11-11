import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  Request,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import type { RequestWithUser } from '../../common/interfaces/interfaces';
import { OrderStatus } from '../../common/enums/order-status.enum';
import { UserEntity } from '../users/users.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('customer')
  @Post()
  async createOrder(
    @Body() data: CreateOrderDto,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized');
    const customer = new UserEntity();
    customer.id = req.user.id;
    return await this.ordersService.create(data, customer);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('customer')
  @Get('my')
  async myOrders(@Request() req: RequestWithUser) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ordersService.findByCustomer(req.user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Get('restaurant')
  async ownerOrders(@Request() req: RequestWithUser) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ordersService.findByOwner(req.user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('rider')
  @Get('available')
  async availableOrders() {
    return await this.ordersService.findAvailableOrders();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('rider')
  @Patch(':id/accept')
  async acceptOrder(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized');
    const rider = new UserEntity();
    rider.id = req.user.id;
    return await this.ordersService.acceptOrder(id, rider);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('rider')
  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: OrderStatus,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ordersService.updateStatus(id, req.user.id, status);
  }
}
