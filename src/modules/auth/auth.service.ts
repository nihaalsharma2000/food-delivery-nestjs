/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserEntity } from '../users/users.entity';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}


  async register(data: RegisterDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: data.email },
    });
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const user = this.userRepository.create(data);
    const savedUser = await this.userRepository.save(user);

    const token = this.jwtService.sign({
      id: savedUser.id,
      role: savedUser.role,
    });

    const { password, ...userWithoutPassword } = savedUser;

    return { user: userWithoutPassword, token };
  }


  async login(email: string, plainPassword: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid email or password');

    const isPasswordValid = await bcrypt.compare(plainPassword, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid email or password');

    const token = this.jwtService.sign({ id: user.id, role: user.role });
    const { password: _, ...result } = user; 
    return { user: result, token };
  }
}
