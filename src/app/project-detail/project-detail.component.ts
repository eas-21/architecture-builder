import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '../shared/header/header.component';
import { PortfolioProject, PortfolioService } from '../Services/Shared/portfolio.service'; // adjust the path

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterModule, CommonModule, MatIconModule, HeaderComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss'
})
export class ProjectDetailComponent {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);
  private portfolio = inject(PortfolioService);

  project?: PortfolioProject;
  previous?: PortfolioProject;
  next?: PortfolioProject;
  safeVideoUrl: SafeResourceUrl | null = null;

  activeIndex = 0;                      // photo shown in the main frame
  selectedImageIndex: number | null = null; // photo open in the lightbox

  constructor() {
    // paramMap (not snapshot) so Previous / Next project links update this page
    this.route.paramMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => this.load(Number(params.get('id'))));
  }

  private load(id: number) {
    this.project = this.portfolio.getById(id);
    this.previous = undefined;
    this.next = undefined;
    this.safeVideoUrl = null;
    this.activeIndex = 0;
    this.selectedImageIndex = null;

    if (!this.project) return;

    if (this.project.video) {
      this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube.com/embed/${this.project.video}?rel=0`
      );
    }

    const siblings = this.portfolio.getByCategory(this.project.category);
    const index = siblings.findIndex(p => p.id === id);
    this.previous = siblings[index - 1];
    this.next = siblings[index + 1];

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0 });
    }
  }

  get backLink(): string {
    return this.project?.category === 'Interior' ? '/interior' : '/architecture';
  }

  get areaLabel(): string {
    const digits = this.project?.area.replace(/[^0-9]/g, '');
    return digits ? `${Number(digits).toLocaleString('en-IN')} sq ft` : '';
  }

  get statusClass(): string {
    return (this.project?.status ?? '').toLowerCase();
  }

  // ---------- Lightbox ----------
  openLightbox(index: number) {
    this.selectedImageIndex = index;
  }

  closeLightbox() {
    this.selectedImageIndex = null;
  }

  nextImage() {
    if (this.selectedImageIndex === null || !this.project) return;
    this.selectedImageIndex = (this.selectedImageIndex + 1) % this.project.gallery.length;
  }

  prevImage() {
    if (this.selectedImageIndex === null || !this.project) return;
    const total = this.project.gallery.length;
    this.selectedImageIndex = (this.selectedImageIndex - 1 + total) % total;
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (this.selectedImageIndex === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowRight') this.nextImage();
    if (event.key === 'ArrowLeft') this.prevImage();
  }
}
