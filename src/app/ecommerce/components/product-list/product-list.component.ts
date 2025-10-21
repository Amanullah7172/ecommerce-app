import { Component, OnInit } from '@angular/core';
import { EcommerceService } from '../../services/ecommerce.service';
import { Product } from '../../interfaces/product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  searchText: string = '';
  loading: boolean = true;

  constructor(private ecommerceService: EcommerceService) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(category: string = '') {
    this.loading = true;
    const obs = category ? this.ecommerceService.getProductsByCategory(category) : this.ecommerceService.getProducts();
    obs.subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  loadCategories() {
    this.ecommerceService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error(err)
    });
  }

  onCategoryChange() {
    this.loadProducts(this.selectedCategory);
  }
}
