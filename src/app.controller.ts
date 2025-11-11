import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './modules/auth/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { Roles } from './common/decorators/roles.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('test')
export class AppController {
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @Get('owner-only')
  ownerAccess() {
    return { message: 'Access granted: Owner route' };
  }
}
