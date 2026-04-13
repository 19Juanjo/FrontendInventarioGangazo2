import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  selectedProduct?: Product;
  isAdmin = false;

  constructor(
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAll().subscribe(data => {
      this.products = data;
    });
  }

  delete(id: number) {
    this.productService.delete(id).subscribe(() => this.loadProducts());
  }

  edit(product: Product) {
    this.selectedProduct = { ...product };
  }

  create() {
    this.selectedProduct = undefined;
  }

  onSaved() {
    this.selectedProduct = undefined;
    this.loadProducts();
  }
}