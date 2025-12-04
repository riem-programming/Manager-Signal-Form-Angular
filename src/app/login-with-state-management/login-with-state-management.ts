import { Component, computed, signal } from '@angular/core';
import {
  form,
  required,
  Field,
  email,
  validate,
  validateHttp,
  disabled,
  hidden,
  readonly,
  submit,
} from '@angular/forms/signals';

@Component({
  selector: 'app-login-with-state-management',
  imports: [Field],
  templateUrl: './login-with-state-management.html',
  styleUrl: './login-with-state-management.scss',
})
export class LoginWithStateManagement {
  loginModel = signal({
    username: '',
    password: '',
    more: {
      email: '',
      phone: '',
      isLocal: false,
    },
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.username, { message: 'El usuario es obligatorio' });
    required(schemaPath.password, { message: 'La contraseña es obligatoria' });
    // email(schemaPath.more.email, { message: 'El formato del email no es valido' });
    validate(schemaPath.more.email, ({ value }) => {
      console.log('Email value: ', value());
      setTimeout(() => {}, 4000);
      // retornar null es que todo esta correcto
      return null;
    });
    // Esto es para la otra seccion de validators custom
    validateHttp(schemaPath.more.email, {
      request: ({ value }) => `https://pokeapi.co/api/v2/pokemon/${value()}`,
      onSuccess: (response: any) => {
        console.log('Response: ', response);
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
  });

  passwordStrength = computed(() => {
    const passwordLenght = this.loginForm.password().value().length;
    if (passwordLenght < 4) return 'Contra fácil';
    if (passwordLenght < 8) return 'Contra media';
    return 'Contra dificil';
  });

  login() {
    // event?.preventDefault();

    // if (this.loginForm().pending()) {
    //   alert('Esta pendiente la validacion');
    //   return;
    // }

    // NO ESTA DETECTANDO PENDIENTES DE FORMULARIOS HIJO
    if (this.loginForm.more.email().pending()) {
      alert('Esta pendiente la validacion');
      return;
    }

    // if (this.loginForm().invalid()) {
    //   alert('Esta algo invalido');
    //   return;
    // }

    // console.log('Esto es el contenido final: ', this.loginModel());

    submit(this.loginForm, async () => {
      // Solo ingresa aca, si todo los valores del formuario son validos, pero no valida las validaciones pendientes al aparecer de los hijos
      // Como more adentro esta email como que no llega a evaluarlo a él

      // if (this.loginForm().pending()) {
      //   alert('Esta pendiente la validacion');
      //   return;
      // }

      console.log('Esto es el contenido final: ', this.loginModel());

      this.loginForm().reset();
      this.loginModel.set({
        username: '',
        password: '',
        more: {
          email: '',
          phone: '',
          isLocal: false,
        },
      });
    });
  }

  // dirty and touched
  documentModel = signal('');
  documentForm = form(this.documentModel);

  // disabled
  orderModel = signal({
    total: 0,
    couponCode: '',
  });
  orderForm = form(this.orderModel, (schemaPath) => {
    disabled(schemaPath.couponCode, ({ valueOf }) => valueOf(schemaPath.total) < 50);
  });

  // hiden
  profileModel = signal({
    isPublic: false,
    publicUrl: 'https://',
  });
  profileForm = form(this.profileModel, (schemaPath) => {
    hidden(schemaPath.publicUrl, ({ valueOf }) => valueOf(schemaPath.isPublic) === false);
  });

  accountModel = signal({
    username: 'Rafa estatico',
    email: 'rafa@unjbg.edu.pe',
  });
  accountForm = form(this.accountModel, (schemaPath) => {
    readonly(
      schemaPath.username,
      ({ valueOf }) => valueOf(schemaPath.email) === 'rafa@unjbg.edu.pe'
    );
  });
}
