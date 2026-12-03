import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { ProjectLayoutComponent } from './project-layout/project-layout.component';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { OverviewComponent } from './overview/overview.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatDividerModule } from '@angular/material/divider'
import { ClientComponent } from './client/client.component';
import { ProjectComponent } from './project/project.component';
const routes: Routes  = [
  {
    path: '', component: AdminDashboardComponent,
    children: [{ path: '', component: OverviewComponent },
      { path: 'projects', component: ProjectComponent },
      { path: 'project/new', component: ProjectLayoutComponent },
      { path: 'projects/edit/:id', component: ProjectLayoutComponent },
      { path: 'client', component: ClientComponent },
      // keeps old links and bookmarks working
      { path: 'project', redirectTo: 'projects/new', pathMatch: 'full' }
    ]
  },
 
      ]


@NgModule({
  declarations: [],
  imports: [
    CommonModule, MatIconModule, MatToolbarModule, MatSidenavModule, MatDividerModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class AdminDashboardModule { }
