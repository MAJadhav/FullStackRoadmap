import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  
  count = signal(0);
  double = computed(() => this.count() * 2);
  isEven = computed(() => this.count() % 2 === 0);

  constructor() {
    effect((onCleanup) => {
      const value = this.count();
      console.log('Count changed to: ', value);

      const timer = setTimeout(() => console.log('Saved', value), 500);
      onCleanup(() => clearTimeout(timer));
    });
  }

  increment() {
    this.count.update(c => c + 1);
  }

  decrement() {
    this.count.update(c => c - 1);
  }
  
  reset() {
    this.count.set(0);
  }
}
