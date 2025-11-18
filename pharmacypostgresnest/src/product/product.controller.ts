// src/product/product.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Req,
  Res,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Product } from './entities/product.entity';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  /*** function to create product document */
  @Post('')
  async createproduct(
    @Res() res: Response,
    @Body('name') name: string,
    @Body('description') description: string,
    @Body('product_code') product_code: string,
    @Body('purchase_price') purchase_price: number,
    @Body('selling_price') selling_price: number,
    @Body('current_stock') current_stock: number,
    @Body('supplier') supplier: string,
    @Body('nutritional_information') nutritional_information: string,
    @Body('notes') notes: string,
    @Body('category') category: string,
    @Body('expiration_date') expiration_date: Date, // Or Date if you prefer to receive a Date object directly
    @Body('storage_location') storage_location: string,
    @Body('lot_number') lot_number: string,
  ) {
    console.log(
      'Im at product.controller.ts - line 40 - go to productService.createproduct',
    );
    const Newproduct: any = await this.productService.createproduct(
      name,
      description,
      product_code,
      purchase_price,
      selling_price,
      current_stock,
      supplier,
      nutritional_information,
      notes,
      category,
      storage_location,
      expiration_date,
      lot_number,
    );
    if (Newproduct) {
      const Createdproduct: any = Newproduct.newproduct;
      return res.status(200).send({
        Newproduct: Createdproduct as Product,
        message: 'product Created Successfully ..',
      });
    }
    if (!Newproduct) {
      res.status(200).send({ message: 'product Not updated successfully' });
    }
  }
  /*** End of the block to create a new product ********************** */
  /**** function to get all products ******************************** */

  @Get('listAll')
  async listAllproducts(@Req() req: Request, @Res() res: Response) {
    console.log('Im at product.controller.ts - listAll - line 73');
    const products: any = await this.productService.listAllproducts();
    if (!products) {
      console.log(
        'Im at products.controller.ts - listAll - line 77 - No products: ',
      );
      return res.status(401).send({
        message: 'Not products fetched, Database Empty ..',
      });
    }
    if (products) {
      console.log(
        'Im at product.controller.ts - line 85 - listAll - products.total: ' + products.total);
      console.log(
        'Im at product.controller.ts - line 87 - products.products: ' + products.products );
      return res.status(200).send({
        message: 'All products fetched successfully',
        total: products.total,
        products: products.products,
      });
    }
  }
  /**** end of function to get all products *********************************/
  /*********** function to get a product by id ********************************/
  @Get('get-single-product/:id')
  async findproductById(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    console.log(
      'Im at product.controller.ts - line 104 - get-single-product/:id ' + id,
    );
    const product: any = await this.productService.findproductById(id);
    return res.status(200).send({
      message: 'Single product Fetched Successfully',
      product: product
    });
  }
  /*********** end of function to get a class by id ***************************/
  /***** update-product function ************************************* */
  @Put('update-product/:id')
  async updateproduct(
    @Param('id') id: string,
    @Res() res: Response,
    @Body('name') name: string,
    @Body('description') description: string,
    @Body('product_code') product_code: string,
    @Body('purchase_price') purchase_price: number,
    @Body('selling_price') selling_price: number,
    @Body('current_stock') current_stock: number,
    @Body('supplier') supplier: string,
    @Body('nutritional_information') nutritional_information: string,
    @Body('notes') notes: string,
    @Body('category') category: string,
    @Body('expiration_date') expiration_date: Date,
    @Body('storage_location') storage_location: string,
    @Body('lot_number') lot_number: string,
  ) {
    console.log(
      'Im at product.controller.ts - line 133 - update-product/:id ' + id,
    );
    const updatedproduct: any = await this.productService.updateproduct(
      id, 
      name,
      description,
      product_code,
      purchase_price,
      selling_price,
      current_stock,
      supplier,
      nutritional_information,
      notes,
      category,
      storage_location,
      expiration_date,
      lot_number,
     );
    return res.status(200).send({
      message: 'product updated successfully',
      updatedproduct,
    });
  }
  /**** End of update product function ******************************** */
  /*********** Delete product function  *********************************/
  @Delete('delete-product/:id')
  deleteproduct(@Param('id') id: string, @Res() res: Response) {
    console.log(
      'Estoy en product.controller.ts - line 161 - deleteproduct - id: ' + id,
    );
    const deletedproduct: any = this.productService.deleteproduct(id);
    console.log(
      'Estoy en product.controller.ts - line 165 - deleteproduct message : ' +
        deletedproduct,
    );
    return res.status(200).json({ message: deletedproduct });
  }
  /******************** End of Delete product function block **************/
  /***** update-product function **************************************************/
  @Put('decrease-product-quantity/:id')
  async updateproductDecrease(
    @Param('id') id: string,
    @Res() res: Response,
    @Body('quantity') quantity: string,
  ) {
    console.log(
      'Im at product.controller.ts - line 179 - decrease-product-quantity/:id ' + id);
    const updatedproduct: any = await this.productService.updateDecreaseproduct(
      id,
      quantity,
    );
    return res.status(200).send({ message: 'product updated successfully',  updatedproduct })
  }
  /**** End of update product function ****************************************/
}
