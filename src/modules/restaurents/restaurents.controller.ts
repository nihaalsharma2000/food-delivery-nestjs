import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RestaurantsService } from './restaurents.service';
import { CreateRestaurantDto } from './dto/create-restaurent.dto';
import type { RequestWithUser } from '../../common/interfaces/interfaces';
import { UpdateRestaurantDto } from './dto/update-restaurent.dto';
import { UserEntity } from '../users/users.entity';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Post()
  async createRestaurant(
    @Body() data: CreateRestaurantDto,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized request');
    const owner = new UserEntity();
    owner.id = req.user.id;
    return await this.restaurantsService.create(data, owner);
  }

  @Get()
  async getAll() {
    return await this.restaurantsService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Get('my')
  async getMyRestaurants(@Request() req: RequestWithUser) {
    if (!req.user) throw new Error('Unauthorized request');
    return await this.restaurantsService.findByOwner(req.user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Patch(':id')
  async updateRestaurant(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateRestaurantDto,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.restaurantsService.update(id, req.user.id, data);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Delete(':id')
  async deleteRestaurant(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized request');
    return await this.restaurantsService.delete(id, req.user.id);
  }
}
