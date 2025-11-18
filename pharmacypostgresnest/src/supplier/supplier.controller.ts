// src/supplier/supplier.controller.ts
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
import { Supplier } from './entities/supplier.entity';
import { SupplierService } from './supplier.service';

@Controller('supplier')
export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  /*** function to create supplier document */
  @Post('create')
  async createsupplier(
    @Res() res: Response,
    @Body('name') name: string,
    @Body('address') address: string,
    @Body('phone') phone: string,
  ) {
    /*console.log(
      'Im at supplier.controller.ts - line 30 - go to supplierService.createsupplier',
    );*/
    const Newsupplier: any = await this.supplierService.createsupplier(
      name,
      address,
      phone,
    );
    if (Newsupplier) {
      const Createdsupplier: any = Newsupplier.newsupplier;
      return res.status(200).send({
        Newsupplier: Createdsupplier as Supplier,
        message: 'supplier Created Successfully ..',
      });
    }
    if (!Newsupplier) {
      res.status(200).send({ message: 'supplier Not updated successfully' });
    }
  }
  /*** End of the block to create a new supplier ********************** */
  /**** function to get all supplieres ******************************** */

  @Get('listAll')
  async listAllSuppliers(@Req() req: Request, @Res() res: Response) {
    console.log('Im at supplier.controller.ts - line 53');
    const Suppliers: any = await this.supplierService.listAllSuppliers();
    if (!Suppliers) {
      //console.log('Im at suppliers.controller.ts - line 53 - No suppliers: ');
      return res.status(401).send({
        message: 'Not suppliers fetched, Database Empty ..',
      });
    }
    if (Suppliers) {
      console.log(
        'Im at supplier.controller.ts - line 63 - suppliers.total: ' +
          Suppliers.total
      );
      console.log(
        'Im at supplier.controller.ts - line 67 - Suppliers.suppliers: ' +
          Suppliers.suppliers
      );
      return res.status(200).send({
        message: 'All suppliers fetched successfully',
        total: Suppliers.total,
        suppliers: Suppliers.suppliers,
      });
    }
  }
  /**** end of function to get all suppliers *********************************/
  /*********** function to get a supplier by id ********************************/
  @Get('get-single-supplier/:id')
  async findsupplierById(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    /*console.log(
      'Im at supplier.controller.ts - line 86 - get-single-supplier/:id ' + id)*/
    const supplier: any = await this.supplierService.findsupplierById(id);
    return res.status(200).send({
      message: 'Single supplier Fetched Successfully',
      supplier: supplier
    });
  }
  /*********** end of function to get a class by id ***************************/
  /***** update-supplier function ************************************* */
  @Put('update-supplier/:id')
  async updatesupplier(
    @Param('id') id: string,
    @Res() res: Response,
    @Body('name') name: string,
    @Body('address') address: string,
    @Body('phone') phone: string,
  ) {
    /*console.log(
      'Im at supplier.controller.ts - line 104 - update-supplier/:id ' + id);*/
    const updatedsupplier: any = this.supplierService.updatesupplier(
      id,
      name,
      address,
      phone,
    );
    return res.status(200).send({
      message: 'supplier updated successfully',
      updatedsupplier,
    });
  }
  /**** End of update supplier function ******************************** */
  /*********** Delete supplier function  *********************************/
  @Delete('delete-supplier/:id')
  deletesupplier(@Param('id') id: string, @Res() res: Response) {
    /*console.log(
      'Estoy en supplier.controller.ts - line 121 - deletesupplier - id: ' + id,
    );*/
    const deletedsupplier: any = this.supplierService.deletesupplier(id);
    /*console.log(
      'Estoy en supplier.controller.ts - line 125 - deletesupplier message : ' +
        deletedsupplier,
    );*/
    return res.status(200).json({ message: deletedsupplier });
}
  /******************** End of Delete supplier function block **************/
}
