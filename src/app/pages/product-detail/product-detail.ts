import { Component, inject, OnInit, signal } from '@angular/core';
import { IProduct } from '../../models/product.model';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  
  // ahora loading es un WritableSignal<boolean>
  loading = signal(true);
  public product?: IProduct;
  
  private _route = inject(ActivatedRoute);
  private _apiService = inject(Api);
  
  ngOnInit(): void {
   this._route.params.subscribe(params => {
     this._apiService.getProductById(params['id']).subscribe((data: IProduct) => {
       this.product = data;
       console.log(this.product);
       this.loading.set(false);
     });
   });
  }


}
