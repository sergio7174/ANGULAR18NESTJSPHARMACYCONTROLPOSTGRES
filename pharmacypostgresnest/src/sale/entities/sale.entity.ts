// src/sale/entities/sale.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Sale {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({})
  name: string;

  @Column({})
  client_CI: string; //Client CI

  @Column({})
  phone: string; // Client Phone

  @Column({})
  products_details: string;

  @Column({})
  seller_name: string;

  @Column({})
  amount_sold: string;

  @Column({})
  quantity_sold: string;

  @Column({})
  createdAt: Date;
}
