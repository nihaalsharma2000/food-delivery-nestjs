import {
  Controller,
  Get,
  Patch,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { RidersService } from './rider.service';
import type { RequestWithUser } from '../../common/interfaces/interfaces';
import { UpdateRiderDto } from './dto/update-rider.dto';

@Controller('riders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('rider')
export class RidersController {
  constructor(private readonly ridersService: RidersService) {}


  @Get('me')
  async getProfile(@Request() req: RequestWithUser) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ridersService.getProfile(req.user.id);
  }


  @Patch('me')
  async updateProfile(@Request() req: RequestWithUser, @Body() data: UpdateRiderDto) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ridersService.updateProfile(req.user.id, data);
  }

  @Get('active')
  async getActiveDeliveries(@Request() req: RequestWithUser) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ridersService.getActiveDeliveries(req.user.id);
  }


  @Get('history')
  async getHistory(@Request() req: RequestWithUser) {
    if (!req.user) throw new Error('Unauthorized');
    return await this.ridersService.getDeliveryHistory(req.user.id);
  }
}
