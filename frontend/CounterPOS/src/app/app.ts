import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './layouts/sidebar/sidebar';
import { Topbar } from './layouts/topbar/topbar';
import { Footer } from './layouts/footer/footer';

@Component({
  imports: [RouterOutlet,Sidebar,Topbar,Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('CounterPOS');
}
