import { MatCardModule } from '@angular/material/card';
import { CommonModule, } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { NgFor } from '@angular/common';
import { Component, ViewChild, ElementRef, inject,DestroyRef } from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router, NavigationEnd, } from '@angular/router';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { BreakpointObserver } from '@angular/cdk/layout'
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { delay, filter } from 'rxjs/operators';
import { MatDividerModule } from '@angular/material/divider';
//import { OverviewComponent } from './overview/overview.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../Services/Shared/auth.service';

export interface UserData {
  id: number;
  name: string; 
  location: string;
  type: string;
  status: string;

}

const ELEMENT_DATA: UserData[] = [
  { id: 1, name: 'Raghul', location: 'Chennai', type: 'architecture', status: 'ongoing' },
  { id: 2, name: 'Mullai', location: 'Namakkal', type: 'Interior', status: 'completed' },
  { id: 3, name: 'Thodi', location: 'Trichy', type: 'architecture', status: 'ongoing' },
  { id: 4, name: 'Vasantham', location: 'Trichy', type: 'architecture', status: 'ongoing' },
  { id: 5, name: 'Greenpark', location: 'Namakkal', type: 'architecture', status: 'ongoing' },
  { id: 6, name: 'Bharathikudil', location: 'Trichy', type: 'architecture', status: 'ongoing' },
  { id: 7, name: 'Rojapalace', location: 'Madurai', type: 'Interior', status: 'Completed' }
];
@UntilDestroy()

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [MatFormFieldModule, RouterOutlet, RouterLink, RouterLinkActive, MatDividerModule, MatToolbarModule, MatSidenavModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule, CommonModule, MatCardModule, MatIconModule, MatProgressBarModule, MatTableModule],

  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  isMobile = false;
  private destroyRef = inject(DestroyRef);
  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLElement>;
  @ViewChild(MatSidenav)
  sidenav!: MatSidenav
  displayedColumns: string[] = ['id', 'name', 'location', 'type', 'status'];
  dataSource = new MatTableDataSource<UserData>(ELEMENT_DATA);
  color = 'red';
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  isSidebarOpen = false;

  cards = [
    { title: 'Projects', value: '18', icon: 'folder_open' },
    { title: 'Clients', value: '12', icon: 'groups' },
    { title: 'Vendor', value: '2', icon: 'payments' },
    //{ title: 'Team Members', value: '8', icon: 'engineering' }
  ];



  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  constructor(private observer: BreakpointObserver) {
    inject(BreakpointObserver)
      .observe('(max-width: 900px)')
      .subscribe(state => (this.isMobile = state.matches));
  }

  
  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      delay(0),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(() => {
      // 1. Reset standard browser window
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      // 2. 🎯 TARGET THE TRUE CONTAINER:
      // Material components use 'mat-sidenav-content' or 'mat-mdc-sidenav-content'
      const matSidenavContent = document.querySelector('.mat-mdc-sidenav-content, .mat-sidenav-content');
      if (matSidenavContent) {
        matSidenavContent.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      // 3. Fallback: Reset everything else matching structural layout blocks
      const scrollableElements = document.querySelectorAll('.dashboard-wrapper, main, .main-content, div');
      scrollableElements.forEach(el => {
        el.scrollTop = 0;
      });
    });
  }

  private resetScroll() {
    // 1. Fixes standard window scrolling
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // 2. Fixes inner layout container scrolling (if your CSS restricts heights)
    if (this.scrollContainer?.nativeElement) {
      this.scrollContainer.nativeElement.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }

  //goto() {
  //  console.log("router..", this.router.navigate(['/dashboard/panel']))
  //  this.router.navigate(['/dashboard/add']);
  //}
  goto(routePage: string) {
    console.log("routerpage path", routePage);
    this.router.navigateByUrl(routePage);
  }
 
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.observer
      .observe(['(max-width: 800px)'])
      .pipe(delay(1), untilDestroyed(this))
      .subscribe((res) => {
        if (res.matches) {
          this.sidenav.mode = 'over';
          this.sidenav.close();
        } else {
          this.sidenav.mode = 'side';
          this.sidenav.open();
        }
      });

    this.router.events
      .pipe(
        untilDestroyed(this),
        filter((e) => e instanceof NavigationEnd)
      )
      .subscribe(() => {
        if (this.sidenav.mode === 'over') {
          this.sidenav.close();
        }
      });
  }
  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
