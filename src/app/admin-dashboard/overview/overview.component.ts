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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { PortfolioProject, PortfolioService } from '../../Services/Shared/portfolio.service'; // adjust the path

/** The shape the table already uses, so overview.component.html does not need to change. */
export interface ProjectRow {
  id: number;
  name: string;
  location: string;
  category: string;
  status: string;
  images: string[];
}

@Component({
  selector: 'app-overview',
  imports: [
    MatFormFieldModule, MatButtonModule, MatInputModule, MatDialogModule, MatTableModule,
    MatSortModule, MatPaginatorModule, CommonModule, MatCardModule, MatIconModule, MatProgressBarModule
  ],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})
export class OverviewComponent implements OnInit {
  private portfolio = inject(PortfolioService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  readonly dialog = inject(MatDialog);

  today = new Date();
  userName = 'Saran'; // or read it from your auth/user service

  cards = [
    { title: 'Projects', value: 0, icon: 'folder_open', theme: 'blue', route: '/dashboard/projects' },
    { title: 'Clients', value: 12, icon: 'groups', theme: 'teal', route: '/dashboard/client' },
    { title: 'Vendors', value: 2, icon: 'storefront', theme: 'amber', route: '/dashboard/vendors' }
  ];

  displayedColumns: string[] = ['name', 'location', 'category', 'status'];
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
      [row.name, row.location, row.category, row.status].join(' ').toLowerCase().includes(filter);

    this.portfolio.projects$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(list => {
        // the table shows the latest five, the card shows the total
        this.cards[0].value = list.length;
        this.dataSource.data = [...list]
          .sort((a, b) => b.id - a.id)
          .slice(0, 5)
          .map(p => this.toRow(p));
      });
  }

  // PortfolioProject -> table row
  private toRow(p: PortfolioProject): ProjectRow {
    return {
      id: p.id,
      name: p.title,
      location: p.place,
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
    this.dataSource.paginator?.firstPage();
  }

  edit(element: ProjectRow) {
    this.router.navigate(['/dashboard/projects/edit', element.id]).then(() => window.scrollTo(0, 0));
  }

  //delete(element: ProjectRow) {
  //  const dialogRef = this.dialog.open(DeleteDialogComponent, {
  //    width: '350px',
  //    data: { id: element.id }
  //  });

  //  dialogRef.afterClosed().subscribe((confirmed: boolean) => {
  //    if (confirmed) {
  //      this.executeDelete(element.id);
  //    }
  //  });
  //}

  executeDelete(id: number) {
    this.portfolio.delete(id); // the table and the count update by themselves
  }
}
