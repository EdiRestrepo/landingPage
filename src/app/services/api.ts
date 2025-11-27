import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IProduct } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private _http = inject(HttpClient);
  private urlBase = "https://fakestoreapi.com/products";

  getProducts(): Observable<IProduct[]> {
    return this._http.get<IProduct[]>(this.urlBase);
  }

  getProductById(id: string): Observable<IProduct> {
    const url = `${this.urlBase}/${id}`;
    return this._http.get<IProduct>(url);
  }

}
