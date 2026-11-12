import { Component, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';
import { Template } from './template/template';
import { Login } from './login/login';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-root',
  imports: [Template, Login, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'LAB';
  b = signal(false);
  connected = signal(false);

  constructor(private router: Router, private auth: AuthService) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.b.set(this.router.url.includes('/login')));

    this.auth.user$.subscribe(user => this.connected.set(!!user));
  }
}