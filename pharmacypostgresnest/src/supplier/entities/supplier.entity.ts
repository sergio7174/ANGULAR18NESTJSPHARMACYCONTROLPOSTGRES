// src/supplier/entities/supplier.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Supplier {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({})
  name: string;

  @Column({})
  address: string;

  @Column({})
  phone: string;

  @Column({})
  createdAt: Date;
}
