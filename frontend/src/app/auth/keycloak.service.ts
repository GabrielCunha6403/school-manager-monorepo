import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { jwtDecode } from 'jwt-decode';

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: string;
  scope: string;
}

interface DecodedToken {
  exp?: number;
  realm_access?: { roles: string[] };
  resource_access?: { [key: string]: { roles: string[] } };
}

@Injectable({ providedIn: 'root' })
export class KeycloakService {
  private tokenKey = 'access_token';
  private refreshTokenKey = 'refresh_token';
  private decodedToken?: DecodedToken;
  private http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  init(): Promise<void> {
    const token = sessionStorage.getItem(this.tokenKey);
    if (token) {
      this.decodedToken = jwtDecode(token);
      return Promise.resolve();
    }

    return Promise.resolve();
  }

  login(username: string, password: string): Observable<TokenResponse> {
    const body = new HttpParams()
      .set('grant_type', 'password')
      .set('username', username)
      .set('password', password)
      .set('scope', 'openid');

    const clientId = 'frontend-service';
    const clientSecret = 'sxQ9EJGeuCzIF1Qy7QGYAzuRpG36uiMf';
    const basicAuth = btoa(`${clientId}:${clientSecret}`);

    return this.http.post<TokenResponse>(
      `${environment.apiSSO}/realms/school-manager-realm/protocol/openid-connect/token`,
      body.toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${basicAuth}`
        }
      }
    ).pipe(
      tap(res => {
        sessionStorage.setItem(this.tokenKey, res.access_token);
        sessionStorage.setItem(this.refreshTokenKey, res.refresh_token);
        this.decodedToken = jwtDecode(res.access_token);
      })
    );
  }

  logout(redirectUri?: string) {
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.refreshTokenKey);
    this.decodedToken = undefined;
    if (redirectUri) window.location.href = window.origin + redirectUri;
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  getRefreshToken(): string | null {
    return sessionStorage.getItem(this.refreshTokenKey);
  }

  hasRole(roles: string[] = []): boolean {
    if (!roles.length) return false;

    if (!this.decodedToken) {
      const token = this.getToken();
      if (!token) return false;
      this.decodedToken = jwtDecode(token);
    }

    const realmRoles: string[] = this.decodedToken?.realm_access?.roles || [];
    const clientRoles: string[] = this.decodedToken?.resource_access?.['frontend-service']?.roles || [];

    // Junta todos os roles do token
    const userRoles = [...realmRoles, ...clientRoles];

    // Verifica se o usuário tem pelo menos uma das roles necessárias
    return roles.some(role => userRoles.includes(role));
  }
}
