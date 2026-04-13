import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { ShoppingCartItemRequest, ShoppingCartResponse } from '../models/cart';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
   private cartUrl = 'http://localhost:9090/cart';

  private cartSubject = new BehaviorSubject<ShoppingCartResponse | null>(null);
  cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {}

  // GET /cart/{userId}
  getCart(userId: number): Observable<ShoppingCartResponse> {
    return this.http.get<ShoppingCartResponse>(`${this.cartUrl}/${userId}`).pipe(
      tap(data => this.cartSubject.next(data))
    );
  }

  // POST /cart/{userId}
  addItem(userId: number, item: ShoppingCartItemRequest): Observable<ShoppingCartResponse> {
    return this.http.post<ShoppingCartResponse>(`${this.cartUrl}/${userId}`, item).pipe(
      tap(data => this.cartSubject.next(data))
    );
  }

  // PUT /cart/{userId}
  updateItem(userId: number, item: ShoppingCartItemRequest): Observable<ShoppingCartResponse> {
    return this.http.put<ShoppingCartResponse>(`${this.cartUrl}/${userId}`, item).pipe(
      tap(data => this.cartSubject.next(data))
    );
  }

  // DELETE /cart/{userId}/{productId}
  removeItem(userId: number, productId: number): Observable<ShoppingCartResponse> {
    return this.http.delete<ShoppingCartResponse>(
      `${this.cartUrl}/${userId}/${productId}`
    ).pipe(
      tap(data => this.cartSubject.next(data))
    );
  }

  // DELETE /cart/clear/{userId}
  clearCart(userId: number): Observable<void> {
    return this.http.delete<void>(`${this.cartUrl}/clear/${userId}`).pipe(
      tap(() => this.cartSubject.next(null))
    );
  }
}
