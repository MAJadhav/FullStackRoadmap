import { Component, signal } from '@angular/core';
import { ProductList } from './products/product-list/product-list';
import { Counter } from './signals/counter/counter';
import { CartSummary } from './cart/cart-summary/cart-summary';

@Component({
  selector: 'app-root',
  imports: [ProductList, Counter, CartSummary],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ng21-lab');
}
