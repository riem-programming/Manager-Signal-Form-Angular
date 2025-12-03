import { Component, signal } from '@angular/core';
import { MenuComponent } from './menu/menu';
import { Login } from './login/login';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [MenuComponent, Login],
})
export class App {
  protected readonly title = signal('myApp');
}
