// src/product/entities/product.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({})
  name: string;

  @Column({})
  description: string;

  @Column({})
  product_code: string;

  @Column({})
  purchase_price: number;

  @Column({})
  selling_price: number;

  @Column({})
  current_stock: number;

  @Column({})
  supplier: string;

  @Column({})
  nutritional_information: string;

  @Column({})
  notes: string;

  @Column({})
  category: string;

  @Column({})
  storage_location: string;

  @Column({})
  expiration_date: Date;

  @Column({})
  lot_number: string;

  @Column({})
  createdAt: Date;
}
