import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '../shared/header/header.component';
import { PortfolioProject, PortfolioService } from '../Services/Shared/portfolio.service'; // adjust the path

@Component({
  selector: 'app-projects',
  imports: [HeaderComponent, CommonModule, MatTabsModule, MatIconModule, RouterModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private portfolio = inject(PortfolioService);

  // Which category this page shows. It comes from the route, e.g.
  // { path: 'interior', component: ProjectsComponent, data: { category: 'Interior' } }
  category: 'Architecture' | 'Interior' = 'Architecture';

  intro: Record<'Architecture' | 'Interior', string> = {
    Architecture: 'Homes, cultural buildings and hospitality spaces, designed around their site and the people who use them.',
    Interior: 'Interiors shaped around how each space is lived in.'
  };

  groups: Record<string, PortfolioProject[]> = {}; // the groups the template shows (one tab each)

  // keeps tabs in the order the data lists them (keyvalue sorts A to Z by default)
  keepOrder = () => 0;

  get hasProjects(): boolean {
    return Object.keys(this.groups).length > 0;
  }

  ngOnInit() {
    this.category = this.route.snapshot.data['category'] === 'Interior' ? 'Interior' : 'Architecture';

    // the portfolio data already has the fields this page needs, so no mapping is required
    this.groups = this.groupBySubcategory(this.portfolio.getByCategory(this.category));
  }

  groupBySubcategory(data: PortfolioProject[]): Record<string, PortfolioProject[]> {
    return data.reduce((acc: Record<string, PortfolioProject[]>, item: PortfolioProject) => {
      (acc[item.subcategory] ??= []).push(item);
      return acc;
    }, {});
  }
}
