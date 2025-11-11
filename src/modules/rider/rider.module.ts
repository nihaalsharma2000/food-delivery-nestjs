import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserEntity } from '../users/users.entity';
import { RidersController } from './rider.controller';
import { RidersService } from './rider.service';
import { OrderEntity } from '../orders/entities/order.entity';


@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, OrderEntity])],
  controllers: [RidersController],
  providers: [RidersService],
})
export class RidersModule {}
