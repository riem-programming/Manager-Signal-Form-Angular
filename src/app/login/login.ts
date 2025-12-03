import { Component, signal } from '@angular/core';
import { form, Field } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [Field],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginModel = signal({
    username: '',
    password: '',
    more: {
      email: '',
      phone: '',
    },
  });

  loginForm = form(this.loginModel);

  // Dos formas diferentes en como asignar el valor a mis formularios
  // Por medio del form
  defaultPassword() {
    this.loginForm.password().value.set('DefaultPassword');
  }

  // Por medio de la misma signal
  setUserSusana() {
    this.loginModel.update((context) => ({ ...context, username: 'Susana' }));
  }

  login() {
    event?.preventDefault();

    const user = this.loginForm.username().value();
    // Lo que recomiendna es poner la signal de loginModel y tal cual ya tenemos todos los valores del formualio
    const password = this.loginModel().password;
    // alert('Estamos iniciando con: ' + user + 'con contraseña: ' + password);

    console.log('This is the result of my form: ', this.loginModel());
  }
}
