import { booleanAttribute, Component, computed, input, model, output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  imports: [],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss',
})
export class StarRating {
  value = model<number>(0);

  max = input<number>(5);

  label = input.required<string>();

  readonly = input(false, { transform: booleanAttribute });

  rated = output<number>();

  stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1));

  rate(star: number) {
    if (this.readonly()) return;
    this.value.set(star);
    this.rated.emit(star);
  }
}
