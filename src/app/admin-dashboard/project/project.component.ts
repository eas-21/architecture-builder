import { Component, DestroyRef, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { PortfolioProject, PortfolioService } from '../../Services/Shared/portfolio.service'; // adjust the path

/** The shape the table already uses, so project.component.html does not need to change. */
export interface ProjectRow {
  id: number;
  title: string;
  place: string;
  category: string;
  status: string;
  images: string[];
}

@Component({
  selector: 'app-project',
  imports: [
    MatFormFieldModule, MatButtonModule, MatInputModule, MatTableModule, MatSortModule,
    MatPaginatorModule, CommonModule, MatCardModule, MatIconModule, MatProgressBarModule
  ],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss'
})
export class ProjectComponent implements OnInit {
  private portfolio = inject(PortfolioService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  today = new Date();
  userName = 'Saran'; // or read it from your auth/user service

  cards = [
    { title: 'Projects', value: 0, icon: 'folder_open', theme: 'blue', route: '/dashboard/projects' },
    { title: 'Clients', value: 12, icon: 'groups', theme: 'teal', route: '/dashboard/client' },
    { title: 'Vendors', value: 2, icon: 'storefront', theme: 'amber', route: '/dashboard/vendors' }
  ];

  displayedColumns = ['id', 'name', 'location', 'category', 'status', 'edit', 'delete'];
  dataSource = new MatTableDataSource<ProjectRow>([]);

  @ViewChild(MatPaginator) set paginator(p: MatPaginator) {
    this.dataSource.paginator = p;
  }

  @ViewChild(MatSort) set sort(s: MatSort) {
    this.dataSource.sort = s;
  }

  ngOnInit() {
    // search only the visible columns (the default would also search the image data)
    this.dataSource.filterPredicate = (row, filter) =>
      [row.title, row.place, row.category, row.status].join(' ').toLowerCase().includes(filter);

    this.portfolio.projects$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(list => {
        // newest first, mapped into table rows
        this.dataSource.data = [...list].sort((a, b) => b.id - a.id).map(p => this.toRow(p));
        this.cards[0].value = list.length;
      });
  }

  // PortfolioProject -> table row
  private toRow(p: PortfolioProject): ProjectRow {
    return {
      id: p.id,
      title: p.title,
      place: p.place,
      category: p.category,
      status: p.status,
      images: p.gallery
    };
  }

  goto(routePage: string) {
    this.router.navigateByUrl(routePage);
  }

  applyFilter(event: Event) {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  edit(row: ProjectRow) {
    this.router.navigate(['/dashboard/projects/edit', row.id]);
  }

  delete(row: ProjectRow) {
    if (confirm(`Delete "${row.title}"?`)) {
      this.portfolio.delete(row.id);
    }
  }
}
