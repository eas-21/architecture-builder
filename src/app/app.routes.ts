
import { Routes, RouterModule, Router } from '@angular/router';
import { NgModule,inject } from '@angular/core';
import { HomeComponent } from '../app/home/home.component';
import { AboutComponent } from '../app/about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { ProjectsComponent } from './projects/projects.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
//import { ProjectInteriorComponent } from './project-interior/project-interior.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { PortfolioService } from './Services/Shared/portfolio.service';
import { AuthService } from './Services/Shared/auth.service';
import { authGuard } from './auth.guard';
export const routes: Routes = [
 
 
  { path: '', loadComponent: () => import('../app/home/home.component').then(m => m.HomeComponent),},
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'architecture', component: ProjectsComponent, data: { category: 'Architecture' } },
  { path: 'architecture/:id', component: ProjectDetailComponent },
  { path: 'interior', component: ProjectsComponent, data: { category: 'Interior' } },
  { path: 'interior/:id', component: ProjectDetailComponent },
  { path: 'project/:id', component: ProjectDetailComponent }, 
  // old /project/4 links keep working and redirect to the new address
  //{
  //  path: 'project/:id',
  //  redirectTo: ({ params }) => {
  //    const project = inject(PortfolioService).getById(Number(params['id']));
  //    return project ? `/${project.category.toLowerCase()}/${project.id}` : '/architecture';
  //  }
  //},
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadChildren: () => import('../app/admin-dashboard/admin-dashboard.module').then(m => m.AdminDashboardModule)
  },
  {
    path: 'logout',
    canActivate: [() => {
      inject(AuthService).logout();
      return inject(Router).createUrlTree(['/login']);
    }],
    children: []
  },
];
