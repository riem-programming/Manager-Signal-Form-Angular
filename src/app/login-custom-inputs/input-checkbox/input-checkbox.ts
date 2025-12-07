import { Component, model, ModelSignal } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';

@Component({
  selector: 'app-input-checkbox',
  imports: [],
  templateUrl: './input-checkbox.html',
  styleUrl: './input-checkbox.scss',
})
export class InputCheckbox implements FormCheckboxControl {
  checked: ModelSignal<boolean> = model(true);

  toggle() {
    this.checked.update((val) => !val);
  }
}
