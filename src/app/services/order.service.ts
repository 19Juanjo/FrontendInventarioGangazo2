import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OrderRequest, OrderResponse } from '../models/order';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly API_URL = 'http://localhost:9090/orders';

  constructor(private http: HttpClient) {}

  buy(userId: number): Observable<OrderResponse> {
    const body: OrderRequest = { userId };
    return this.http.post<OrderResponse>(`${this.API_URL}/buy`, body);
  }

  getHistory(userId: number): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.API_URL}/history/${userId}`);
  }

  getAllOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.API_URL}/admin`);
  }
}
