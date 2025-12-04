import { Component, signal } from '@angular/core';
import { MenuComponent } from './menu/menu';
import { Login } from './login/login';
import { LoginWithStateManagement } from './login-with-state-management/login-with-state-management';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [MenuComponent, Login, LoginWithStateManagement],
})
export class App {
  protected readonly title = signal('myApp');
}
