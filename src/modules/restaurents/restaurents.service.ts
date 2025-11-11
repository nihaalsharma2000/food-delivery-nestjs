import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../users/users.entity';
import { RestaurantEntity } from './entities/restaurent.entity';
import { CreateRestaurantDto } from './dto/create-restaurent.dto';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(RestaurantEntity)
    private readonly restaurantRepository: Repository<RestaurantEntity>,
  ) {}

  async create(data: CreateRestaurantDto, owner: UserEntity) {
    const restaurant = this.restaurantRepository.create({
      ...data,
      owner,
    });
    return await this.restaurantRepository.save(restaurant);
  }

  async findAll() {
    return await this.restaurantRepository.find({
      relations: ['owner'],
    });
  }

  async findByOwner(ownerId: number) {
    return await this.restaurantRepository.find({
      where: { owner: { id: ownerId } },
      relations: ['owner'],
    });
  }

  async update(id: number, ownerId: number, data: Partial<RestaurantEntity>) {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!restaurant) throw new NotFoundException('Restaurant not found');
    if (restaurant.owner.id !== ownerId)
      throw new ForbiddenException('You can only update your own restaurants.');

    Object.assign(restaurant, data);
    return await this.restaurantRepository.save(restaurant);
  }
  
  async delete(id: number, ownerId: number) {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!restaurant || restaurant.owner.id !== ownerId) {
      throw new ForbiddenException('You can only delete your own restaurants.');
    }

    return await this.restaurantRepository.remove(restaurant);
  }
}
