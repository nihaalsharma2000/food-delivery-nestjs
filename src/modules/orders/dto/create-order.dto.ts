import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { OrderStatus } from '../../../common/enums/order-status.enum';

export class CreateOrderDto {
  @IsInt()
  @Min(1)
  quantity: number;

  @IsInt()
  restaurantId: number;

  @IsInt()
  menuId: number;

  @IsOptional() 
  @IsEnum(OrderStatus)
  status?: OrderStatus;
}
