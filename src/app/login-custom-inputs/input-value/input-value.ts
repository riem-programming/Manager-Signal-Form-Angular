import {
  Component,
  input,
  InputSignal,
  InputSignalWithTransform,
  model,
  ModelSignal,
  OutputRef,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import type { DisabledReason, ValidationError, WithOptionalField } from '@angular/forms/signals';

@Component({
  selector: 'app-input-value',
  imports: [],
  templateUrl: './input-value.html',
  styleUrl: './input-value.scss',
})
export class InputValue implements FormValueControl<string> {
  value = model('');

  // Temeos como terminos reservados que al ingresarlos se nos autocompleta el tipado del mismo
  touched = model<boolean>(false); // en este eejmplo toucher se puede usar model como input tambein
  dirty = model<boolean>(false);
  invalid = input<boolean>(false);
  readonly = input<boolean>(false);
  disabled = input<boolean>(false);
  disabledReasons = input<readonly WithOptionalField<DisabledReason>[]>([]);
  errors = input<readonly WithOptionalField<ValidationError>[]>([]);

  // Tambien podemos tener las validacioens su valores de true, false dependinedo del tipo
  minLength = input<number | undefined>(undefined);
  required = input<boolean>(false);

  // por general yo recomeindo mejor solo usar el invalid y touched con esos estados tariamos bien
}
