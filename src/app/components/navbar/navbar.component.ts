import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn(); 
  }
  get isAdmin(): boolean { 
    return this.authService.isAdmin(); 
  }
  get username(): string { 
    return this.authService.getUsername() ?? ''; 
  }

  logout(): void {
    this.authService.logout();
  }
}
