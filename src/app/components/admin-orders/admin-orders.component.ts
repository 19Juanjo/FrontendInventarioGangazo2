import { Component, OnInit } from '@angular/core';
import { OrderResponse } from '../../models/order';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-orders',
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.scss'
})
export class AdminOrdersComponent implements OnInit {
   orders: OrderResponse[] = [];
  loading = true;
  errorMsg = '';

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    public router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/productos']);
      return;
    }
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'Error al cargar las órdenes';
        this.loading = false;
      }
    });
  }

  get totalVentas(): number {
    return this.orders.reduce((acc, o) => acc + o.total, 0);
  }
}
