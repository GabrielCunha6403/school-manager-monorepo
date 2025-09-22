import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, Router } from "@angular/router";
import { KeycloakService } from '../../auth/keycloak.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnInit {
  private keycloakService = inject(KeycloakService);
  public router = inject(Router);
  public username: string = '';
  public routeList: any[] = [
    { route: '/cursos', label: 'Cursos' },
    { route: '/users', label: 'Usuários' },
  ]

  ngOnInit(): void {
    this.getUsername()
  }

  getUsername() {
    const token = sessionStorage.getItem("access_token");
    if (!token) {
      this.username = '';
      return;
    }

    try {
      // O token JWT tem 3 partes: header.payload.signature
      const payload = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payload));

      // Normalmente o Keycloak envia em `preferred_username`
      this.username = decodedPayload.preferred_username || decodedPayload.sub || '';
    } catch (e) {
      console.error("Erro ao decodificar token:", e);
      this.username = '';
    }
  }

  logout() {
    this.keycloakService.logout("/login");
  }
}
