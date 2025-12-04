import { JsonPipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import {
  Field,
  form,
  hidden,
  max,
  maxLength,
  min,
  minLength,
  pattern,
  required,
  validate,
  validateHttp,
} from '@angular/forms/signals';

@Component({
  selector: 'app-login-validation',
  imports: [Field, JsonPipe],
  templateUrl: './login-validation.html',
  styleUrl: './login-validation.scss',
})
export class LoginValidation {
  registerModel = signal({
    username: '',
    password: '',
    confirmPassword: '',
    age: 0,
    isAdult: false,
    documentNumber: '',
    more: {
      size: 10,
      description: '',
    },
  });

  registerForm = form(this.registerModel, (schemaPath) => {
    required(schemaPath.username, { message: 'Ingrese un usuario' });
    required(schemaPath.password, { message: 'Ingrese una contraseña' });
    required(schemaPath.confirmPassword, { message: 'Ingrese nuevamente la contraseña' });

    minLength(schemaPath.password, 8, { message: 'Mínimo 8 caracteres' });
    maxLength(schemaPath.password, 10, { message: 'Máximo 10 caracteres' });

    min(schemaPath.age, 0, { message: 'Ingrese una edad valida min' });
    max(schemaPath.age, 120, { message: 'Ingrese una edad valida max' });

    hidden(schemaPath.documentNumber, ({ valueOf }) => !valueOf(schemaPath.isAdult));
    required(schemaPath.documentNumber, {
      message: 'Ingrese el número de documento',
      // No es necesario el when, como para ocultar campos para eso esta hidden, q ya realiza el papel de volverlo opcional en le formulario
      // when: ({ valueOf }) => valueOf(schemaPath.isAdult),
    });
    pattern(schemaPath.documentNumber, /^\d{8}$/, { message: 'Ingrese por ejemplo 74127472' });

    validate(schemaPath.confirmPassword, ({ value, valueOf }) => {
      const password = valueOf(schemaPath.password);
      const confirmPassword = value();
      if (password !== confirmPassword) {
        return {
          kind: 'passwordMismatch',
          message: 'Las contraseñas no coinciden',
        };
      }
      return null;
    });
    validateHttp(schemaPath.username, {
      request: ({ value }) => `https://pokeapi.co/api/v2/pokemon/${value()}`,
      onSuccess: (response: any) => {
        if (response.name !== 'pikachu')
          return {
            kind: 'Pokemon',
            message: 'No se detecto a pikachu',
          };

        return null;
      },
      onError: (error) => ({
        kind: 'networkError',
        message: 'No se pudo verificar con la request',
      }),
    });

    min(schemaPath.more.size, 10, { message: 'El minimo es 10' });
    max(schemaPath.more.size, 100, { message: 'El maximo es 100' });
    maxLength(schemaPath.more.description, ({ valueOf }) => valueOf(schemaPath.more.size), {
      message: 'El máximo se supero',
    });
  });

  constructor() {
    effect(() => {
      const age = this.registerForm.age().value();
      const isAdult = age >= 18;
      // DEBEMOS TENER CUIDADO CON LOS BUCLES INFINITOS AL GENERAR UN CAMIBO EN UNA SIGNAL, ES DECIR SER PRECISO EN CAUNDO Y SOLO EN ESOS ESCENARIOS CAMBIAR EL VALOR
      this.registerModel.update((context) => {
        if (context.isAdult === isAdult) return context;

        return { ...context, isAdult };
      });
    });
  }

  register() {
    // como se esperaba el pending solo funciona por el momento para hijos directos del formulario pero hijos indirectos no detecta su pending
    if (this.registerForm().pending()) {
      alert('Algo todavia esta pendiente');
      return;
    }

    if (this.registerForm().invalid()) {
      alert('Algo todavia tiene errores');
      return;
    }
    console.log('Form: ', this.registerModel());
  }
}
