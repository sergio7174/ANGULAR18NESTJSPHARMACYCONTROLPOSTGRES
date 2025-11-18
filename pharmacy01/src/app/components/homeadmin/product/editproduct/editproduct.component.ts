import { Component, inject, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { bootstrapTruck } from '@ng-icons/bootstrap-icons';
import { bootstrapFileMedical } from '@ng-icons/bootstrap-icons';
import { bootstrapHouseAddFill } from '@ng-icons/bootstrap-icons';
import { bootstrapTelephoneForwardFill } from '@ng-icons/bootstrap-icons';
import { bootstrapCurrencyDollar } from '@ng-icons/bootstrap-icons';
import { bootstrapCardList } from '@ng-icons/bootstrap-icons';
import { bootstrapCalendarDateFill } from '@ng-icons/bootstrap-icons';
/*** import services ***********************************************************/
import { ProductsService } from '../../../../core/services/products/products.service';
import { SuppliersService } from '../../../../core/services/suppliers/suppliers.service';
import { AuthService } from './../../../../core/services/auth/auth.service';
import { CategoryService } from '../../../../core/services/admin/category.service';
import { ToastrService } from 'ngx-toastr';
import { InputTextModule } from 'primeng/inputtext';

import { Product } from '../../../../core/interfaces/product';

import { NumericDirective } from '../../../../core/directive/numeric.directive';

import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-editproduct',
  standalone: true,
  imports: [
             ReactiveFormsModule,
             CardModule,
             InputTextModule,
             ButtonModule,
             NgIcon,
             NumericDirective,
             AsyncPipe,
  ],
  providers: [provideIcons({ bootstrapTruck, 
                           bootstrapHouseAddFill, bootstrapTelephoneForwardFill, bootstrapFileMedical,
                           bootstrapCurrencyDollar,
                           bootstrapCardList,
                           bootstrapCalendarDateFill }),ToastrService],
  templateUrl: './editproduct.component.html',
  styleUrl: './editproduct.component.css'
})
export class EditproductComponent implements OnInit{

  // Declare the following property to inject the DestroyRef service:
private readonly destroyRef = inject(DestroyRef);

/***************end block new procedure ****** */

/** vars to handle suppliers Data */
suppliers: any=[];
itemsSuppliers: any = [];

/** vars to handle product Data */
products: any=[];
itemsproducts: any = [];
UpdatedProduct:any=[];
// Data that I want to get from URL sended by login component 
ItemProductId: string | null = null;

/**** vars to handle category Data */

categories: any=[];
itemsCategories: any = [];

// var to handle messages from backend about the product process
mensajeBackend:any=[];
dataproduct:any=[];
newproduct:any=[];

// inject services dependecies 
private readonly productsService = inject(ProductsService);
private readonly categoriesService = inject(CategoryService);
private readonly productService = inject(ProductsService);
private readonly suppliersService = inject(SuppliersService);
private readonly router = inject(Router);
private readonly AuthService = inject(AuthService);
private readonly toast = inject (ToastrService);
private readonly routerParam = inject(ActivatedRoute);

/** Form Group and Validations ***/
editproductForm = new FormGroup(
  {
  name: new FormControl('', [Validators.required, Validators.minLength(4)]),
  product_code: new FormControl('', [Validators.required, Validators.minLength(5) ]), 
  description: new FormControl('', [Validators.required ]), 
  purchase_price: new FormControl('', [Validators.required, Validators.min(1) ]),
  selling_price: new FormControl('', [Validators.required, Validators.min(1) ]), 
  current_stock: new FormControl('', [Validators.required ]),
  expiration_date: new FormControl('', [Validators.required ]),
  category: new FormControl('', [Validators.required ]), 
  lot_number: new FormControl('', [Validators.required ]),
  storage_location: new FormControl('', [Validators.required ]),
  nutritional_information: new FormControl('', [Validators.required ]),
  notes: new FormControl('', [Validators.required ]),
  
    
  },);

ngOnInit(): void {
  this.getSuppliers();
  this.getproducts();
  this.getCategories(); 
  this.updateProductData();

      this.routerParam.paramMap.subscribe(params =>{
        
        this.ItemProductId = params.get('id')});
        const id = this.ItemProductId;

    alert ("Estoy en ngOnInit - editproduct - line 95 - id: "+id);


    this.getProductData(id); 
}

//** Get products function  */
getproducts() {
  this.productService.getproductsList().pipe(
    takeUntilDestroyed(this.destroyRef)).subscribe({
    next: (response) => {     
      this.products = response;
      this.itemsproducts = this.products.products; 
    }})
  }
//** Get Suppliers function  */
getSuppliers() {
  this.suppliersService.getsuppliersList().pipe(
    takeUntilDestroyed(this.destroyRef)).subscribe({
    next: (response) => {     
      this.suppliers = response;
      this.itemsSuppliers = this.suppliers.suppliers; 
    }})
  }

/*** Get Categories function ***/

getCategories() {

  this.categoriesService.getCategoryList().pipe(
    takeUntilDestroyed(this.destroyRef)).subscribe({
    next: (response) => {
         
      this.categories = response;
      this.itemsCategories = this.categories.Categories; 

    }})
}

// delete all fields in form
updateProductData(){

  this.editproductForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(4)]),
    product_code: new FormControl('', [Validators.required, Validators.minLength(5) ]), 
    description: new FormControl('', [Validators.required ]), 
    purchase_price: new FormControl('', [Validators.required, Validators.min(1) ]),
    selling_price: new FormControl('', [Validators.required, Validators.min(1) ]), 
    current_stock: new FormControl('', [Validators.required ]),
    expiration_date: new FormControl('', [Validators.required ]),
    category: new FormControl('', [Validators.required ]), 
    lot_number: new FormControl('', [Validators.required ]),
    storage_location: new FormControl('', [Validators.required ]),
    nutritional_information: new FormControl('', [Validators.required ]),
    notes: new FormControl('', [Validators.required ]),
    
      
  }); 
} // End of updateProductData function*/

getProductData(id:any): void {

  //alert("Estoy en geProductData - editproduct.component - line 171 - getProductData - id: "+ id);

  // get the data, to fill the form 
  this.productService.getproductById(id).subscribe((data:any) => {

     //alert("Estoy en getProductrData - editproduct.component - line 176 - data.product.name: "+data.product.name);


    this.editproductForm.patchValue({
    name: data.product.name,
    product_code: data.product.product_code, 
    description: data.product.description, 
    purchase_price: data.product.purchase_price,
    selling_price: data.product.selling_price, 
    current_stock: data.product.current_stock,
    expiration_date: data.product.expiration_date,
    category: data.product.category,
    lot_number: data.product.lot_number,
    storage_location: data.product.storage_location,
    nutritional_information: data.product.nutritional_information,
    notes: data.product.notes,
    
      
    });


  }); } // End of Product Data

  onEditproduct() {

  /**** for testing purposes ************/
  try{
    if(this.editproductForm.valid){
      alert('editproductForm form is valid');
    } else {
      alert('editproductForm form invalid');
    }
  } catch(error){}

 /**** End block for testing purposes */ 
 /**** Check if the form is invalid ****/


 if (this.editproductForm.invalid) {
  this.toast.error('Error','Please complete all required fields.');
  return;
}

  const postData = { ...this.editproductForm.value };

  this.routerParam.paramMap.subscribe(params =>{
        
    this.ItemProductId = params.get('id')});
    const idProduct: any = this.ItemProductId;

    alert("Estoy en onEditProduct - editproduct.component - line 226 - idProduct: "+idProduct);
  
  this.productsService.editproduct( postData , idProduct).pipe(
    takeUntilDestroyed(this.destroyRef)).subscribe({
    next: (response) => {
        
        this.dataproduct = response;
        this.mensajeBackend = this.dataproduct.message;
        this.UpdatedProduct = this.dataproduct.updatedproduct;

        alert("Estoy en editproduct.component - line 235 - this.mensajeBackend:  "+this.mensajeBackend);
        alert("Estoy en product.component - line 236 - this.Updatedproduct:  " +this.UpdatedProduct);

      if (!this.UpdatedProduct) {     
        if (this.mensajeBackend){
          this.toast.error(this.mensajeBackend);
        }}

 if (this.UpdatedProduct) {
      this.toast.success('Create Product  - line 244 -Create product successfully');
       this.router.navigate(['/listproducts']);
      //window.location.reload();
      // reset form: reactiveFurnitureForm
      this.editproductForm.reset();

      // go to /furnitureCreate page
      //this.router.navigate(['/listproducts'],)
      // to reload page - I go to another page and later to the one that I want To go
this.router.navigateByUrl('/homeAdmin', {skipLocationChange: true})// first I go to /admin
.then(() => this.router.navigate(['/editproduct/:id',idProduct])); // then I go to /editproduct page
      console.log(response);
    }},
    error: (err) => {
      console.log(err);
  
      this.toast.error('Something went wrong');
    },
  });
}
// finish of onEditproduct function

get name() { return this.editproductForm.controls['name']}
get product_code() { return this.editproductForm.controls['product_code']}
get purchase_price() { return this.editproductForm.controls['purchase_price']}
get selling_price() { return this.editproductForm.controls['selling_price']}
get current_stock() { return this.editproductForm.controls['current_stock']}
get expiration_date() { return this.editproductForm.controls['expiration_date']}
get lot_number() { return this.editproductForm.controls['lot_number']}
get storage_location() { return this.editproductForm.controls['storage_location']}
get nutritional_information() { return this.editproductForm.controls['nutritional_information']}
get notes() { return this.editproductForm.controls['notes']}
get category() { return this.editproductForm.controls['category']}

}
