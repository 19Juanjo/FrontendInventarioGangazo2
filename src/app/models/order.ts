export interface OrderRequest {
  userId: number;
}

export interface OrdenItemsResponse {
  productId: number;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderResponse {
  id: number;
  date: string;
  total: number;
  items: OrdenItemsResponse[];
}
