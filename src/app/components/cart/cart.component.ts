import { Component, OnDestroy, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { ShoppingCartResponse } from '../../models/cart';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit, OnDestroy{
  products: Product[] = [];
  cart: ShoppingCartResponse | null = null;
  totalItems = 0;
  totalPrice = 0;
  confirming = false;
  adding: number | null = null;

  private cartSub!: Subscription;

  private get userId(): number {
    return this.authService.getUserId()!;
  }

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCart();

    this.cartSub = this.cartService.cart$.subscribe(data => {
      this.cart       = data;
      this.totalItems = data?.items.reduce((acc, i) => acc + i.Quantity, 0) ?? 0;
      this.totalPrice = data?.total ?? 0;
    });
  }

  ngOnDestroy(): void {
    this.cartSub.unsubscribe();
  }

  loadProducts() {
    this.productService.getAll().subscribe(data => {
      this.products = data;
    });
  }

  loadCart() {
    this.cartService.getCart(this.userId).subscribe({
      error: () => {}
    });
  }

  addToCart(product: Product) {
    this.adding = product.id!;
    this.cartService.addItem(this.userId, {
      productId: product.id!,
      quantity: 1
    }).subscribe({
      next: () => this.adding = null,
      error: () => this.adding = null
    });
  }

  changeQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    this.cartService.updateItem(this.userId, { productId, quantity }).subscribe({
      error: () => {}
    });
  }

  removeItem(productId: number) {
    this.cartService.removeItem(this.userId, productId).subscribe({
      error: () => {}
    });
  }

  confirmOrder() {
    this.confirming = true;
    this.orderService.buy(this.userId).subscribe({
      next: () => {
        this.confirming = false;
        this.loadCart();
      },
      error: () => this.confirming = false
    });
  }

  onClearCart() {
    this.cartService.clearCart(this.userId).subscribe({
      error: () => {}
    });
  }
}
