// /src/supplier/dto/ create-supplier.dto.ts
import { IsString, IsDate } from 'class-validator';

export class CreateSupplierDto {
  @IsString()
  name: string;

  @IsString()
  address: string;

  @IsString()
  phone: string;

  @IsDate()
  createdAt: Date;
}
