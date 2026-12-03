import { Component, computed, inject, signal, afterNextRender, ElementRef, viewChild, viewChildren } from '@angular/core';
import { Category, Product, PRODUCTS } from '../product.model';
import { CartService } from '../../cart/cart-service';
import { StarRating } from '../../shared/star-rating/star-rating';

@Component({
  selector: 'app-product-list',
  imports: [StarRating],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {

  protected readonly cart = inject(CartService);
  
  private readonly searchBox = viewChild.required<ElementRef<HTMLInputElement>>('box');
  private readonly ratingWidgets = viewChildren(StarRating);

  protected readonly unratedOnScreen = computed(()=> {
    return this.ratingWidgets().filter(w => w.value() === 0).length;
  });

  focusFirstUnrated() {
    this.ratingWidgets().find(w => w.value() === 0)?.focus();
  }

  products = signal<Product[]>(PRODUCTS);
  searchTerm = signal<string>('');
  category = signal<Category | 'all'>('all');

  filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const cat = this.category();
    return this.products().filter(p => p.name.toLocaleLowerCase().includes(term) && (cat === 'all' || p.category === cat));
  });

  ratings = signal<Record<number, number>>({});
  lastMessage = signal('');

  ratedCount = computed(() => Object.keys(this.ratings()).length);

  constructor() {
    afterNextRender(() => this.searchBox().nativeElement.focus());
  }

  ratingOf(id: number): number {
    return this.ratings()[id] ?? 0;
  }

  setRating(id: number, stars: number) {
    this.ratings.update(r => ({...r, [id]: stars}));
  }

  onRated(product: Product, stars: number) {
    this.lastMessage.set(`Thanks! You rated ${product.name} ${stars}★`);
  }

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
