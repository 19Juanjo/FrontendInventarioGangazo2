// Request — lo que se manda al backend
export interface ShoppingCartItemRequest {
  productId: number;
  quantity: number;
}

// Response de cada item
export interface ShoppingCartItemResponse {
  productoId: number;
  nameProduct: string;
  price: number;
  Quantity: number;   
  subtotal: number;
}

// Response del carrito completo
export interface ShoppingCartResponse {
  carritoId: number;
  items: ShoppingCartItemResponse[];
  total: number;
}
