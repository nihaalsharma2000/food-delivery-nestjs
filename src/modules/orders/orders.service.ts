import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from './entities/order.entity';
import { RestaurantEntity } from '../restaurents/entities/restaurent.entity';
import { MenuEntity } from '../menus/entities/menu.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UserEntity } from '../users/users.entity';
import { OrderStatus } from '../../common/enums/order-status.enum';
import { IsNull } from 'typeorm';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
    @InjectRepository(RestaurantEntity)
    private readonly restaurantRepository: Repository<RestaurantEntity>,
    @InjectRepository(MenuEntity)
    private readonly menuRepository: Repository<MenuEntity>,
  ) {}

  async create(data: CreateOrderDto, customer: UserEntity) {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id: data.restaurantId },
    });
    const menu = await this.menuRepository.findOne({
      where: { id: data.menuId },
    });

    if (!restaurant || !menu) {
      throw new NotFoundException('Restaurant or menu item not found');
    }

    const order = this.orderRepository.create({
      customer,
      restaurant,
      menu,
      quantity: data.quantity,
      status: OrderStatus.PENDING,
    });

    return await this.orderRepository.save(order);
  }

  async findByOwner(ownerId: number) {
    return await this.orderRepository.find({
      where: { restaurant: { owner: { id: ownerId } } },
      relations: ['restaurant', 'customer', 'menu'],
    });
  }

  async findAvailableOrders() {
    return await this.orderRepository.find({
      where: { rider: IsNull(), status: OrderStatus.PENDING },
      relations: ['restaurant', 'menu', 'customer'],
    });
  }

  async acceptOrder(orderId: number, rider: UserEntity) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });
    if (!order) throw new NotFoundException('Order not found');

    if (order.rider) throw new ForbiddenException('Order already taken');

    order.rider = rider;
    order.status = OrderStatus.ACCEPTED;
    return await this.orderRepository.save(order);
  }

  async updateStatus(orderId: number, riderId: number, status: OrderStatus) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['rider'],
    });
    if (!order) throw new NotFoundException('Order not found');
    if (!order.rider || order.rider.id !== riderId)
      throw new ForbiddenException('You can only update your own deliveries');

    order.status = status;
    return await this.orderRepository.save(order);
  }

  async findByCustomer(customerId: number) {
    return await this.orderRepository.find({
      where: { customer: { id: customerId } },
      relations: ['restaurant', 'menu'],
    });
  }
}
