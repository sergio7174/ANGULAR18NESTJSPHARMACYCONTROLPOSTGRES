import { Injectable, NotFoundException } from '@nestjs/common';
import { Supplier } from './entities/supplier.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(Supplier)
    private supplierRepository: Repository<Supplier>,
    private configService: ConfigService,
  ) {}
  /****function to create a supplier document ****************************/
  async createsupplier(name: string, address: string, phone: string) {
    //console.log('Im at supplier.services.ts - line 19 - createsupplier');
    const GetSupplierParams = {
      name: name,
      address: address,
      phone: phone,
      createdAt: new Date(),
    };
    const newsupplier: any =
      await this.supplierRepository.save(GetSupplierParams);

    return newsupplier as Supplier;
  }
  /**** end of the block to create a supplier document *******************/
  /*****************  function to put(update) a supplier by Id ***********************/
  async updatesupplier(
    id: string,
    name: string,
    address: string,
    phone: string,
  ) {
    //console.log('supplier.service - line 36 - id: ' + id);
    const itemSupplier: any = await this.supplierRepository.findOneBy({ id });

    if (!itemSupplier) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    const GetSupplierParams = {
      name: name,
      address: address,
      phone: phone,
      createdAt: itemSupplier.createdAt,
    };

    // Apply partial updates from GetSupplierParams
    Object.assign(itemSupplier, GetSupplierParams);

    return this.supplierRepository.save(itemSupplier); // Saves and returns the updated entity
  }
  /*****************  end of block function to put a supplier by Id ********************/
  /*** function to get all categories ************************************/
  async listAllSuppliers(page = 1, limit = 20) {
    console.log('Estoy en supplier.service - line 39 - listAllSuppliers');
    const [suppliers, total] = await this.supplierRepository.findAndCount({
      take: limit,
      skip: (page - 1) * limit,
    });
    if (total > 0) {
      /*console.log(
        'Estoy en supplier.service - line 54 - listAllSuppliers: '+ suppliers[0]. name);*/
      //console.log('Estoy en supplier.service - line 76 - total: ' + total);
      return { suppliers, total };
    }
  }
  /***** End of function to get all Categories *******************************/
  /*****************  function to get a supplier by Id ***********************/
  async findsupplierById(id: string) {
    const supplier = await this.supplierRepository.findOne({
      where: { id },
    });
    /*console.log(
      'Estoy en supplier.Service - line 84 - findsupplierById: ' + supplier,
    );*/
    if (!supplier) {
      throw new NotFoundException('supplier not found');
    }
    return supplier;
  }
  /*********************** end of function to get a supplier by Id  *********/
  /**** funtion to delete a supplier *******************************************************/
  async deletesupplier(id: string) {
    /* console.log(
      'Estoy en supplier.service.ts - deletesupplier - line 87 - id : ' + id);*/
    const deletedsupplier = await this.supplierRepository.delete(id);
    /*console.log(
      'Estoy en supplier.service.ts - line 90 - deletesupplier : ' + deletedsupplier);*/
    if (!deletedsupplier) {
      const message: string = 'supplier not found ..';
      /*console.log(
        'Estoy en supplier.service.ts - line 94 - deletesupplier - message : ' + message);*/
      return message;
    }
    const message: string = 'supplier Deleted Successfully ..';
    /*console.log(
      'Estoy en supplier.service.ts - line 102 - deletesupplier - message : ' + message);*/
    return message;
  }
  /***** End of Block to funtion to delete a supplier ***********************************/
}
