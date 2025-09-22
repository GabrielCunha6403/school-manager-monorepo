import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { KeycloakService } from './keycloak.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

export const authGuard: CanActivateFn = (route, state) => {
    const kc = inject(KeycloakService);
    const router = inject(Router);
    const message = inject(MessageService)

    if (!kc.isLoggedIn()) {
        console.warn("Usuário não autenticado, redirecionando...");
        router.navigate(['/login'], { queryParams: { redirectUrl: state.url } });
        return false;
    }

    const requiredRoles = route.data['roles'];

    if (requiredRoles && !kc.hasRole(requiredRoles)) {
        console.error("Acesso negado: usuário não possui permissão");
        message.add({ severity: 'error', summary: `Acesso negado: usuário não possui permissão` });
        return false;
    }

    return true;
};
