import { Component, computed, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-input-display',
  imports: [],
  templateUrl: './input-display.html',
  styleUrl: './input-display.scss',
})
export class InputDisplay implements FormValueControl<number> {
  value = model(0); // Mostrar numeros como 1234.56

  displayValue = computed(() => {
    return this.value()
      .toFixed(2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ','); // Mostrar "1,234.56"
  });

  handleInput(input: string) {
    const num = parseFloat(input.replace(/[^0-9.]/g, '')); // volvemos del displayValue a number
    if (!isNaN(num)) this.value.set(num);
  }
}
