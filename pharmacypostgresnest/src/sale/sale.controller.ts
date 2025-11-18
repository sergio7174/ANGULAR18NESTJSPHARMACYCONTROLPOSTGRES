// src/sale/sale.controller.ts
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
import { Sale } from './entities/sale.entity';
import { SaleService } from './sale.service';

@Controller('sales')
export class SaleController {
  constructor(private readonly saleService: SaleService) {}
  /*** function to create sale document */
  @Post('')
  async createsale(
    @Res() res: Response,
    @Body('name') name: string,
    @Body('client_CI') client_CI: string,
    @Body('phone') phone: string,
    @Body('products_details') products_details: string,
    @Body('seller_name') seller_name: string,
    @Body('amount_sold') amount_sold: string,
    @Body('quantity_sold') quantity_sold: string,
  ) {
    console.log(
      'Im at sale.controller.ts - line 33 - go to saleService.createsale',
    );
    const Newsale: any = await this.saleService.createsale(
      name,
      client_CI,
      phone,
      products_details,
      seller_name,
      amount_sold,
      quantity_sold );
    if (Newsale) {
      const Createdsale: any = Newsale.newsale;
      return res.status(200).send({
        Newsale: Createdsale as Sale,
        message: 'sale Created Successfully ..',
      });
    }
    if (!Newsale) {
      res.status(200).send({ message: 'sale Not updated successfully' });
    }
  }
  /*** End of the block to create a new sale ********************** */
  /**** function to get all sales ******************************** */

  @Get('listAll')
  async listAllsales(@Req() req: Request, @Res() res: Response) {
    console.log('Im at sale.controller.ts - listAll - line 59');
    const sales: any = await this.saleService.listAllsales();
    if (!sales) {
      console.log('Im at sales.controller.ts - line 62 - No sales: ');
      return res.status(401).send({
        message: 'Not sales fetched, Database Empty ..',
      });
    }
    if (sales) {
      console.log(
        'Im at sale.controller.ts - line 69 - sales.total: ' + sales.total
      );
      console.log(
        'Im at sale.controller.ts - line 72 - sales.sales: ' + sales.sales
      );
      return res.status(200).send({
        message: 'All sales fetched successfully',
        total: sales.total,
        sales: sales.sales,
      });
    }
  }
  /**** end of function to get all sales *********************************/
  /*********** function to get a sale by id ********************************/
  @Get('get-single-sale/:id')
  async findsaleById(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    console.log(
      'Im at sale.controller.ts - line 90 - get-single-sale/:id ' + id,
    );
    const Sale: any = await this.saleService.findsaleById(id);
    return res.status(200).send({
      message: 'Single sale Fetched Successfully',
      sale: Sale
    });
  }
  /*********** end of function to get a class by id ***************************/
  /***** update-sale function ************************************* */
  @Put('update-sale/:id')
  async updatesale(
    @Param('id') id: string,
    @Res() res: Response,
    @Body('name') name: string,
    @Body('client_CI') client_CI: string,
    @Body('phone') phone: string,
    @Body('products_details') products_details: string,
    @Body('seller_name') seller_name: string,
    @Body('amount_sold') amount_sold: string,
    @Body('quantity_sold') quantity_sold: string,
  ) {
    console.log(
      'Im at sale.controller.ts - line 113 - update-sale/:id ' + id);
    const updatedsale: any = this.saleService.updatesale(
      id,
      name,
      client_CI,
      phone,
      products_details,
      seller_name,
      amount_sold,
      quantity_sold
    );
    return res.status(200).send({
      message: 'sale updated successfully',
      updatedsale,
    });
  }
  /**** End of update sale function ******************************** */
  /*********** Delete sale function  *********************************/
  @Delete('delete-sale/:id')
  deletesale(@Param('id') id: string, @Res() res: Response) {
    console.log(
      'Estoy en sale.controller.ts - line 134 - deletesale - id: ' + id,
    );
    const deletedsale: any = this.saleService.deletesale(id);
    console.log(
      'Estoy en sale.controller.ts - line 138 - deletesale message : ' +
        deletedsale,
    );
    return res.status(200).json({ message: deletedsale });
}
  /******************** End of Delete sale function block **************/
}
