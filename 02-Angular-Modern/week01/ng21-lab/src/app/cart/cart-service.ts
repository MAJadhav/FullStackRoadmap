import { computed, effect, Injectable, signal } from '@angular/core';
import { CartItem } from './cart-item.model';
import { Product } from '../products/product.model';

const STORAGE_KEY = 'cart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly _items = signal<CartItem[]>(this.loadFromStorage());

  readonly items = this._items.asReadonly();

  readonly count = computed(() => this._items().reduce((n, i) => n + i.qty, 0));

  readonly total = computed(() => this._items().reduce((s, i) => s + (i.product.discountPrice ?? i.product.price) * i.qty, 0 ));

  constructor() {
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
    })
  }

  add(product:Product) {
    this._items.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      return existing ? items.map(i => i.product.id === product.id ? {...i, qty: i.qty + 1} : i) : [...items, {product, qty: 1}];
    })
  }

  remove(id: number) {
    this._items.update(items => items.filter(i => i.product.id !== id));
  }

  clear() {
    this._items.set([]);
  }

  private loadFromStorage() : CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}
