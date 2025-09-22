import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { KeycloakService } from '../../auth/keycloak.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    InputTextModule,
    PasswordModule,
    FormsModule,
    Button
],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private keycloakService = inject(KeycloakService);
  private message = inject(MessageService);
  private router = inject(Router);

  public username: string = '';
  public password: string = '';

  login() {
    this.keycloakService.login(this.username, this.password)
    .subscribe({
      next: (res) => {
        console.log('Login realizado com sucesso', res);
        if(this.keycloakService.hasRole(["administrador"])) this.router.navigate(['/users']);
        else  this.router.navigate(['/cursos']);
      },
      error: (err) => {
        console.log(err);
        
        this.message.add({ severity: 'error', summary: `Username e/ou senha incorretos`, detail: err.error.error_description });
      }
    });
  }

}
