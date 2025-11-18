import { Injectable, NotFoundException } from '@nestjs/common';
import { Sale } from './entities/sale.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';

@Injectable()
export class SaleService {
  constructor(
    @InjectRepository(Sale)
    private saleRepository: Repository<Sale>,
    private configService: ConfigService,
  ) {}
  /****function to create a sale document ****************************/
  async createsale(
    name: string,
    client_CI: string,
    phone: string,
    products_details: string,
    seller_name: string,
    amount_sold: string,
    quantity_sold: string,
  ) {
    console.log('Im at sale.services.ts - line 23 - createsale');
    const GetsaleParams = {
      name: name,
      client_CI: client_CI,
      phone: phone,
      products_details: products_details,
      seller_name: seller_name,
      amount_sold: amount_sold,
      quantity_sold: quantity_sold,
      createdAt: new Date(),
    };
    const newsale: any = await this.saleRepository.save(GetsaleParams);
    return newsale as Sale;
  }
  /**** end of the block to create a sale document *******************/
  /*****************  function to put(update) a sale by Id ***********************/
  async updatesale(
    id: string,
    name: string,
    client_CI: string,
    phone: string,
    products_details: string,
    seller_name: string,
    amount_sold: string,
    quantity_sold: string,
  ) {
    console.log('sale.service - line 50 - id: ' + id);
    const itemsale: any = await this.saleRepository.findOneBy({ id });
    if (!itemsale) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    const GetsaleParams = {
      name: name,
      client_CI: client_CI,
      phone: phone,
      products_details: products_details,
      seller_name: seller_name,
      amount_sold: amount_sold,
      quantity_sold: quantity_sold,
      createdAt: new Date(),
    };

    // Apply partial updates from GetsaleParams
    Object.assign(itemsale, GetsaleParams);
    return this.saleRepository.save(itemsale); // Saves and returns the updated entity
  }
  /*****************  end of block function to put a sale by Id ********************/
  /*** function to get all categories ************************************/
  async listAllsales(page = 1, limit = 20) {
    console.log('Estoy en sale.service - line 74 - listAllsales');
    const [sales, total] = await this.saleRepository.findAndCount({
      take: limit,
      skip: (page - 1) * limit,
    });
    if (total > 0) {
      console.log(
        'Estoy en sale.service - line 81 - listAllsales: ' + sales[0].name,
      );
      console.log('Estoy en sale.service - line 83 - total: ' + total);
      return { sales, total };
    }
  }
  /***** End of function to get all Categories *******************************/
  /*****************  function to get a sale by Id ***********************/
  async findsaleById(id: string) {
    const sale = await this.saleRepository.findOne({
      where: { id },
    });
    console.log('Estoy en sale.Service - line 93 - findsaleById: ' + sale );
    if (!sale) {
      throw new NotFoundException('sale not found');
    }
    return sale;
  }
  /*********************** end of function to get a sale by Id  *********/
  /**** funtion to delete a sale *******************************************************/
  async deletesale(id: string) {
    console.log(
      'Estoy en sale.service.ts - deletesale - line 102 - id : ' + id,
    );
    const deletedsale = await this.saleRepository.delete(id);
    console.log(
      'Estoy en sale.service.ts - line 107 - deletesale : ' + deletedsale,
    );
    if (!deletedsale) {
      const message: string = 'sale not found ..';
      console.log(
        'Estoy en sale.service.ts - line 94 - deletesale -message : ' + message,
      );
      return message;
    }
    const message: string = 'sale Deleted Successfully ..';
    console.log(
      'Estoy en sale.service.ts - line 118 - deletesale - message : ' + message,
    );
    return message;
  }
  /***** End of Block to funtion to delete a sale ***********************************/
}
