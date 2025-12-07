import { Component, signal } from '@angular/core';
import { InputValue } from './input-value/input-value';
import { InputCheckbox } from './input-checkbox/input-checkbox';
import { JsonPipe } from '@angular/common';
import { form, Field, required, disabled, minLength } from '@angular/forms/signals';
import { InputDisplay } from './input-display/input-display';

@Component({
  selector: 'app-login-custom-inputs',
  imports: [InputValue, InputCheckbox, JsonPipe, Field, InputDisplay],
  templateUrl: './login-custom-inputs.html',
  styleUrl: './login-custom-inputs.scss',
})
export class LoginCustomInputs {
  formModel = signal({
    username: '',
    isActive: true,
    money: 0,
  });

  form = form(this.formModel, (schemaPath) => {
    required(schemaPath.username, { message: 'El input es obligatorio' });
    // en disabled si deovlemos en ves de un true un string este se encomendara al disabledReason para los mensajes
    disabled(schemaPath.username, ({ valueOf }) =>
      !valueOf(schemaPath.isActive) ? 'El usuario esta inactivo' : false
    );

    minLength(schemaPath.username, 10, { message: 'El input le falta caracteres' });
  });

  verifyForm() {
    if (this.form().invalid()) {
      alert('No es valido');
      return;
    }
    alert('Es valido');
  }

  resetForm() {
    this.form().reset();
    this.formModel.set({
      username: '',
      isActive: true,
      money: 0,
    });
  }
}
