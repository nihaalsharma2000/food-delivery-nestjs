import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Request,
  Patch,
} from '@nestjs/common';
import { MenusService } from './menus.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import type { RequestWithUser } from '../../common/interfaces/interfaces';
import { UpdateMenuDto } from './dto/update-menu.dto';

@Controller('menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // Only owners can create menu items
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Post()
  async createMenu(
    @Body() data: CreateMenuDto,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized request');
    return await this.menusService.create(data, req.user.id);
  }

 
  @Get()
  async getAllMenus() {
    return await this.menusService.findAll();
  }

  @Get('restaurant/:id')
  async getByRestaurant(@Param('id', ParseIntPipe) id: number) {
    return await this.menusService.findByRestaurant(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Patch(':id')
  async updateMenu(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateMenuDto,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.menusService.update(id, req.user.id, data);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Delete(':id')
  async deleteMenu(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: RequestWithUser,
  ) {
    if (!req.user) throw new Error('Unauthorized request');
    return await this.menusService.delete(id, req.user.id);
  }
}
