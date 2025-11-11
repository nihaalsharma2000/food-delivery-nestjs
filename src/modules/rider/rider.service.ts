import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { UserEntity } from '../users/users.entity';
import { OrderEntity } from '../orders/entities/order.entity';
import { OrderStatus } from '../../common/enums/order-status.enum';

@Injectable()
export class RidersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
  ) {}

  async getProfile(id: number) {
    const rider = await this.userRepository.findOne({ where: { id } });
    if (!rider) throw new NotFoundException('Rider not found');
    return rider;
  }

  async updateProfile(id: number, data: Partial<UserEntity>) {
    const rider = await this.userRepository.findOne({ where: { id } });
    if (!rider) throw new NotFoundException('Rider not found');
    Object.assign(rider, data);
    return await this.userRepository.save(rider);
  }

  async getActiveDeliveries(riderId: number) {
    return await this.orderRepository.find({
      where: {
        rider: { id: riderId },
        status: Not(OrderStatus.DELIVERED),
      },
      relations: ['restaurant', 'menu', 'customer'],
    });
  }

  async getDeliveryHistory(riderId: number) {
    return await this.orderRepository.find({
      where: {
        rider: { id: riderId },
        status: OrderStatus.DELIVERED,
      },
      relations: ['restaurant', 'menu', 'customer'],
    });
  }
}
