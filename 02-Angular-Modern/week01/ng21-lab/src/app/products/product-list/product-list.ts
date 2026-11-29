import { Component, computed, signal } from '@angular/core';
import { Category, Product, PRODUCTS } from '../product.model';
import { LegacyCartService } from '../../cart/legacy-cart.service';
import { CartService } from '../../cart/cart-service';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {

  products = signal<Product[]>(PRODUCTS);
  searchTerm = signal<string>('');
  category = signal<Category | 'all'>('all');

  filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const cat = this.category();
    return this.products().filter(p => p.name.toLocaleLowerCase().includes(term) && (cat === 'all' || p.category === cat));
  });

  constructor(public cart: CartService) {}

  clearFilters() {
    this.searchTerm.set('');
    this.category.set('all');
  }

  setCategory(category: Category | 'all') {
    this.category.set(category);
  }

  shuffleList(){
    this.products.update(list => [...list].sort(() => Math.random() - 0.5));
  }
}
