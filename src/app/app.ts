import { Component, signal } from '@angular/core';
import { MenuComponent } from './menu/menu';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [MenuComponent],
})
export class App {
  protected readonly title = signal('myApp');
}
