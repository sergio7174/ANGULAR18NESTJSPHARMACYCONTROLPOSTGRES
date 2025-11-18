import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    private configService: ConfigService,
  ) {}

  /****function to create a product document ****************************/
  async createproduct(
    name: string,
    description: string,
    product_code: string,
    purchase_price: number,
    selling_price: number,
    current_stock: number,
    supplier: string,
    nutritional_information: string,
    notes: string,
    category: string,
    storage_location: string,
    expiration_date: Date,
    lot_number: string,
  ) {
    console.log(
      'Im at product.services.ts - line 33 - createproduct - name: ' + name,
    );
    const GetproductParams = {
      name: name,
      description: description,
      product_code: product_code,
      purchase_price: purchase_price,
      selling_price: selling_price,
      current_stock: current_stock,
      supplier: supplier,
      nutritional_information: nutritional_information,
      notes: notes,
      category: category,
      storage_location: storage_location,
      expiration_date: expiration_date,
      lot_number: lot_number,
      createdAt: new Date(),
    };
    const newproduct: any = await this.productRepository.save(GetproductParams);
    return newproduct as Product;
  }
  /**** end of the block to create a product document *******************/
  /*****************  function to put(update) a product by Id ***********************/
  async updateproduct(
    id: string,
    name: string,
    description: string,
    product_code: string,
    purchase_price: number,
    selling_price: number,
    current_stock: number,
    supplier: string,
    nutritional_information: string,
    notes: string,
    category: string,
    storage_location: string,
    expiration_date: Date,
    lot_number: string,
  ) {
    console.log('product.service - line 72 - id: ' + id);
    const itemproduct: any = await this.productRepository.findOneBy({ id });
    if (!itemproduct) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    const GetproductParams = {
      name: name,
      description: description,
      product_code: product_code,
      purchase_price: purchase_price,
      selling_price: selling_price,
      current_stock: current_stock,
      supplier: supplier,
      nutritional_information: nutritional_information,
      notes: notes,
      category: category,
      storage_location: storage_location,
      expiration_date: expiration_date,
      lot_number: lot_number,
      createdAt: new Date(),
    };
    // Apply partial updates from GetproductParams
    Object.assign(itemproduct, GetproductParams);
    return this.productRepository.save(itemproduct); // Saves and returns the updated entity
  }
  /*****************  end of block function to put a product by Id ********************/
  /*** function to get all products ************************************/
  async listAllproducts(page = 1, limit = 20) {
    console.log('Estoy en product.service - line 101 - listAllProducts');
    const [products, total] = await this.productRepository.findAndCount({
      take: limit,
      skip: (page - 1) * limit,
    });
    if (total > 0) {
      console.log(
        'Estoy en product.service - line 108 - listAllProducts: '+ products[0]. name);
      console.log('Estoy en product.service - line 109 - total: ' + total);
      return { products, total };
    }
  }
  /***** End of function to get all Products *******************************/
  /*****************  function to get a product by Id ***********************/
  async findproductById(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
    });
    console.log(
      'Estoy en product.Service - line 120 - findproductById: ' + product,
    );
    if (!product) {
      throw new NotFoundException('product not found');
    }
    return product;
  }
  /*********************** end of function to get a product by Id  *********/
  /**** funtion to delete a product *******************************************************/
  async deleteproduct(id: string) {
    console.log(
      'Estoy en product.service.ts - deleteproduct - line 131 - id : ' + id);
    const deletedproduct = await this.productRepository.delete(id);
    console.log(
      'Estoy en product.service.ts - line 134 - deleteproduct : ' + deletedproduct);
    if (!deletedproduct) {
      const message: string = 'product not found ..';
      console.log(
        'Estoy en product.service.ts - line 138 - deleteproduct - message : ' + message);
      return message;
    }
    const message: string = 'product Deleted Successfully ..';
    console.log(
      'Estoy en product.service.ts - line 143 - deleteproduct - message : ' + message);
    return message;
  }
  /***** End of Block to funtion to delete a product ***********************************/
  /**********  function to put(update) a decrease amount of product stock by Id ********/
  async updateDecreaseproduct(id: string, quantity: string) {
    const Elementcount = Number(quantity);
    console.log(
      'Estoy en product.service - updateDecreaseproduct - line 151 - Elementcount: ',
      +Elementcount,
    );
    console.log(
      'Estoy en product.service - updateDecreaseproduct - line 155 - id: ' + id );

    // find the current stock of the product
    const product: any = await this.productRepository.findOne({
      where: { id },
    });
    const productQuantity = product.current_stock;

    console.log(
      'Estoy en product.service - updateDecreaseproduct - line 164 -  productQuantity: ' + productQuantity,
    );

    // calculate the new stock
    const updatedProductQuantity: any = productQuantity - Elementcount;

    if (productQuantity <= 0) {
      console.log('There is not Product');
      return { message: 'There is not Product' };
    } else {
      const CurrentStock = { current_stock: updatedProductQuantity };
      Object.assign(product, CurrentStock);
      const updatedProduct = await this.productRepository.save(product); // Save the updated item
      if (updatedProduct) {
        console.log('Product updated successfully:', updatedProduct);
        return { message: 'Product updated successfully', updatedProduct };
      } else {
        console.log('User not found');
        return { message: 'Product Not updated successfully' };
      }
    }
  }

  /*****************  end of block function to put a product by Id ***********************/
}
