import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    },
    {
        path: 'users',
        loadComponent: () => import('./pages/users/users.component').then(m => m.UsersComponent),
        children: [
            {
                path: ':cdUser/detail',
                loadComponent: () => import('./pages/users/detail/detail.component').then(m => m.DetailComponent),
                canActivate: [authGuard],
                data: { roles: ["administrador"] }
            }
        ],
        canActivate: [authGuard],
        data: { roles: ["administrador"] }
    },
    {
        path: 'users/register',
        loadComponent: () => import('./pages/users/register/register.component').then(m => m.RegisterComponent),
        canActivate: [authGuard],
        data: { roles: ["administrador"] }
    },
    {
        path: 'users/:cdUser/edit',
        loadComponent: () => import('./pages/users/register/register.component').then(m => m.RegisterComponent),
        canActivate: [authGuard],
        data: { roles: ["administrador"] }
    },
    {
        path: 'cursos',
        loadComponent: () => import('./pages/cursos/cursos.component').then(m => m.CursosComponent),
        children: [
            {
                path: ':cdCurso/detail',
                loadComponent: () => import('./pages/cursos/detail/detail.component').then(m => m.DetailComponent),
                canActivate: [authGuard],
                data: { roles: ["coordenador"] }
            }
        ],
        canActivate: [authGuard],
        data: { roles: ["coordenador", "professor", "aluno"] }
    },
    {
        path: 'cursos/register',
        loadComponent: () => import('./pages/cursos/register/register.component').then(m => m.RegisterComponent),
        canActivate: [authGuard],
        data: { roles: ["coordenador"] }
    },
    {
        path: 'cursos/:cdCurso/edit',
        loadComponent: () => import('./pages/cursos/register/register.component').then(m => m.RegisterComponent),
        canActivate: [authGuard],
        data: { roles: ["coordenador"] }
    },
    {
        path: 'cursos/:cdCurso/disciplinas',
        loadComponent: () => import('./pages/disciplinas/disciplinas.component').then(m => m.DisciplinasComponent),
        canActivate: [authGuard],
        data: { roles: ["coordenador"] },
        children: [
            {
                path: ':cdDisciplina/detail',
                loadComponent: () => import('./pages/disciplinas/detail/detail.component').then(m => m.DetailComponent),
                canActivate: [authGuard],
                data: { roles: ["coordenador"] },
            }
        ]
    },
    {
        path: 'cursos/:cdCurso/disciplinas/register',
        loadComponent: () => import('./pages/disciplinas/register/register.component').then(m => m.RegisterComponent),
        canActivate: [authGuard],
        data: { roles: ["coordenador"] },
    },
    {
        path: 'cursos/:cdCurso/disciplinas/:cdDisciplina/edit',
        loadComponent: () => import('./pages/disciplinas/register/register.component').then(m => m.RegisterComponent),
        canActivate: [authGuard],
        data: { roles: ["coordenador"] },
    },
    {
        path: 'cursos/:cdCurso/matriz-curricular',
        loadComponent: () => import('./pages/matriz-curricular/matriz-curricular.component').then(m => m.MatrizCurricularComponent),
        canActivate: [authGuard],
        data: { roles: ["coordenador", "professor", "aluno"] }
    },
];
