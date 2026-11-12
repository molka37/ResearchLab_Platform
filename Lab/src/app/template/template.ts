import { Component, ViewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { filter } from 'rxjs';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-template',
  imports: [
    RouterLink,
    RouterOutlet,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
  ],
  templateUrl: './template.html',
  styleUrl: './template.css',
})
export class Template {
  @ViewChild('drawer') drawer!: MatSidenav;

  constructor(private router: Router, private auth: AuthService) {
    // Ferme le menu à chaque navigation
    router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.drawer?.close());

   
  }

  logout() {
  this.auth.signOut().then(() => this.router.navigate(['/login']));
}
}