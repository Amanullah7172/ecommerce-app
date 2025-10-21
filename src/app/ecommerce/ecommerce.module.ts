import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EcommerceRoutingModule } from './ecommerce-routing.module';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { CartComponent } from './components/cart/cart.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FilterPipe } from '../shared/pipes/filter.pipe';

@NgModule({
  declarations: [
    NavbarComponent,
    ProductListComponent,
    ProductDetailsComponent,
    CartComponent,
    FilterPipe
  ],
  imports: [
    CommonModule,
    EcommerceRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  exports: [
    NavbarComponent
  ]
})
export class EcommerceModule { }
