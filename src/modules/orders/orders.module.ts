import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { OrderEntity } from './entities/order.entity';
import { RestaurantEntity } from '../restaurents/entities/restaurent.entity';
import { MenuEntity } from '../menus/entities/menu.entity';


@Module({
  imports: [TypeOrmModule.forFeature([OrderEntity, RestaurantEntity, MenuEntity])],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
