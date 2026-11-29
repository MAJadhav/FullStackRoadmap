import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Product } from '../products/product.model';
import { CartItem } from './cart-item.model';

@Injectable({ providedIn: 'root' })
export class LegacyCartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();
  count$ = this.items$.pipe(map((items) => items.reduce((n, i) => n + i.qty, 0)));
  total$ = this.items$.pipe(
    map((items) =>
      items.reduce((s, i) => s + (i.product.discountPrice ?? i.product.price) * i.qty, 0),
    ),
  );

  add(product: Product) {
    const items = this.itemsSubject.value;
    const existing = items.find((i) => i.product.id === product.id);
    this.itemsSubject.next(
      existing
        ? items.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { product, qty: 1 }],
    );
  }
  remove(id: number) {
    this.itemsSubject.next(this.itemsSubject.value.filter((i) => i.product.id !== id));
  }
  clear() {
    this.itemsSubject.next([]);
  }
}
