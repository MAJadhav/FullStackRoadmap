import { Component, signal } from '@angular/core';
import { ProductList } from './products/product-list/product-list';
import { CartSummary } from './cart/cart-summary/cart-summary';
import { StarRating } from './shared/star-rating/star-rating';
import { Panel } from './shared/panel/panel';
import { PanelFooter } from './shared/panel/panel-footer';

@Component({
  selector: 'app-root',
  imports: [ProductList, CartSummary, StarRating, Panel, PanelFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ng21-lab');

  workoutRating = signal(3);
}
