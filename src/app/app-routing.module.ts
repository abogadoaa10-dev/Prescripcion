// Angular Import
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// project import
import { AdminComponent } from './theme/layout/main-authenticated/admin.component';
import { GuestComponent } from './theme/layout/no-authenticated/guest.component';
import { authGuard } from './guards/auth.guard';
import { AdminAuthenticatedComponent } from './theme/layout/admin-authenticated/admin-authenticated.component';
import { adminAuthGuard } from './guards/admin-auth.guard';
import { GuestAdminComponent } from './theme/layout/admin-no-authenticated/guestAdmin.component';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: '/mis-procesos',
        pathMatch: 'full'
      },
      {
        path: 'component',
        loadChildren: () => import('./pages/ui-element/ui-basic.module').then((m) => m.UiBasicModule)
      },
      {
        path: 'mis-procesos',
        loadComponent: () => import('./pages/processes/processes.component')
      },
      {
        path: 'documentos',
        loadComponent: () => import('./pages/documents/documents.component')
      },
      {
        path: 'mis-procesos/:id',
        loadComponent: () => import('./pages/processes-detail/processes-detail.component')
      }

    ]
  },
{
   path: 'admin',
    component: AdminAuthenticatedComponent,
    canActivate: [adminAuthGuard],
    children: [
      {
        path: 'carga-masiva',
        loadComponent: () => import('./pages/masive-load/masive-load.component')
      }
    ]
  },
  {
    path: '',
    component: GuestComponent,
    children: [
      {
        path: 'auth/signin',
        loadComponent: () => import('./pages/authentication/sign-in/sign-in.component')
      }
    ]
  },
  {
    path: 'admin-login',
    component: GuestAdminComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/authentication/sign-in-admin/sign-in-admin.component')
      }
    ]
  },
  {path: '**', redirectTo: '/mis-procesos' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
