import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuDto } from './dto/create-menu.dto';
import { MenuEntity } from './entities/menu.entity';
import { RestaurantEntity } from '../restaurents/entities/restaurent.entity';

@Injectable()
export class MenusService {
  constructor(
    @InjectRepository(MenuEntity)
    private readonly menuRepository: Repository<MenuEntity>,
    @InjectRepository(RestaurantEntity)
    private readonly restaurantRepository: Repository<RestaurantEntity>,
  ) {}

  async create(data: CreateMenuDto, ownerId: number) {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id: data.restaurantId },
      relations: ['owner'],
    });

    if (!restaurant) throw new NotFoundException('Restaurant not found');
    if (restaurant.owner.id !== ownerId)
      throw new ForbiddenException(
        'You can only add menu items to your own restaurant',
      );

    const menu = this.menuRepository.create({
      name: data.name,
      price: data.price,
      description: data.description,
      restaurant,
    });

    return await this.menuRepository.save(menu);
  }

  async findAll() {
    return await this.menuRepository.find({ relations: ['restaurant'] });
  }

  async findByRestaurant(restaurantId: number) {
    return await this.menuRepository.find({
      where: { restaurant: { id: restaurantId } },
      relations: ['restaurant'],
    });
  }
  async update(id: number, ownerId: number, data: Partial<MenuEntity>) {
    const menu = await this.menuRepository.findOne({
      where: { id },
      relations: ['restaurant', 'restaurant.owner'],
    });

    if (!menu) throw new NotFoundException('Menu not found');
    if (menu.restaurant.owner.id !== ownerId)
      throw new ForbiddenException(
        'You can only update menu items from your own restaurant.',
      );

    Object.assign(menu, data);
    return await this.menuRepository.save(menu);
  }

  async delete(id: number, ownerId: number) {
    const menu = await this.menuRepository.findOne({
      where: { id },
      relations: ['restaurant', 'restaurant.owner'],
    });

    if (!menu) throw new NotFoundException('Menu not found');
    if (menu.restaurant.owner.id !== ownerId)
      throw new ForbiddenException(
        'You can only delete menu items from your own restaurant',
      );

    return await this.menuRepository.remove(menu);
  }
}
