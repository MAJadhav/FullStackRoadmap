import { Product } from '../products/product.model';

export interface CartItem {
  product: Product;
  qty: number;
}