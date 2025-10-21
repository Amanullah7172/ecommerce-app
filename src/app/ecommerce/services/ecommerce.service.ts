import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/product.model';

@Injectable({
  providedIn: 'root'
})
export class EcommerceService {
  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

getCategories(): Observable<string[]> {
  return this.http.get<string[]>('https://fakestoreapi.com/products/categories');
}

getProductsByCategory(category: string): Observable<Product[]> {
  return this.http.get<Product[]>(`https://fakestoreapi.com/products/category/${category}`);
}

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}
