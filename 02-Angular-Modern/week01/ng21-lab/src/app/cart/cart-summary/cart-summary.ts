import { Component } from '@angular/core';
import { LegacyCartService } from '../legacy-cart.service';
import { AsyncPipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-summary',
  imports: [AsyncPipe, CurrencyPipe],
  templateUrl: './cart-summary.html',
  styleUrl: './cart-summary.scss',
})
export class CartSummary {
  constructor(public cart: LegacyCartService){}
}
