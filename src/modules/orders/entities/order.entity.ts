import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderStatus } from '../../../common/enums/order-status.enum';
import { UserEntity } from '../../users/users.entity';
import { RestaurantEntity } from '../../restaurents/entities/restaurent.entity';
import { MenuEntity } from '../../menus/entities/menu.entity';



@Entity({ name: 'orders' })
export class OrderEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.id, { onDelete: 'SET NULL' })
  customer: UserEntity;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.id, {
    onDelete: 'CASCADE',
  })
  restaurant: RestaurantEntity;

  @ManyToOne(() => MenuEntity, (menu) => menu.id, { onDelete: 'CASCADE' })
  menu: MenuEntity;

  @Column('int')
  quantity: number;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @ManyToOne(() => UserEntity, (user) => user.id, { nullable: true })
  rider: UserEntity | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
