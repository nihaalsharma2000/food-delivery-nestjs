import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenusController } from './menus.controller';
import { MenusService } from './menus.service';
import { MenuEntity } from './entities/menu.entity';
import { RestaurantEntity } from '../restaurents/entities/restaurent.entity';


@Module({
  imports: [TypeOrmModule.forFeature([MenuEntity, RestaurantEntity])],
  controllers: [MenusController],
  providers: [MenusService],
})
export class MenusModule {}
