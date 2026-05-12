import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import {
  Product,
  ProductsResponse
} from './products';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  private readonly http = inject(HttpClient);

  getProducts(
    skip: number,
    limit: number
  ): Observable<ProductsResponse> {

    return this.http.get<ProductsResponse>(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      
    );
  }
}