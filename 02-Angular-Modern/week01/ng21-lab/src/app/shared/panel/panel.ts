import { Component, computed, contentChild, input, signal } from '@angular/core';
import { PanelFooter } from './panel-footer';

@Component({
  selector: 'app-panel',
  imports: [],
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
})
export class Panel {
  heading = input.required<string>();

  private readonly footer = contentChild(PanelFooter);
  protected readonly hasFooter = computed(() => !!this.footer());
  protected readonly collapsed = signal(false);
}
