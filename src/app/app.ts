import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Students } from './students/students';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Students, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('school');
}
