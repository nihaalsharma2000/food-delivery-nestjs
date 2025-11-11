
import { IsOptional, IsString } from 'class-validator';

export class UpdateRiderDto {

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  vehicleType?: string;
}
