import { CUSTOM_ELEMENTS_SCHEMA, Component, ElementRef, NgZone, ViewChild, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../shared/header/header.component';
import { YouTubePlayerModule } from '@angular/youtube-player';
import type { SwiperContainer } from 'swiper/element';
import { PortfolioProject, PortfolioService } from '../Services/Shared/portfolio.service'; // adjust the path

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

function titleCase(text: string): string {
  return text.toLowerCase().replace(/\b\w/g, letter => letter.toUpperCase());
}

const SWIPER_CONFIG = {
  slidesPerView: 1,
  spaceBetween: 15,
  loop: true,
  pagination: { clickable: true },
  navigation: true,
  autoplay: {
    delay: 5000,                 // time between slides in milliseconds
    disableOnInteraction: false, // keeps autoplay running after the visitor swipes
    pauseOnMouseEnter: true      // pauses while the mouse is over the slider
  },
  // If images drop on resize, force Swiper to fix structural lengths
  roundLengths: true,
  breakpoints: {
    640: { slidesPerView: 1, spaceBetween: 20 },
    1024: { slidesPerView: 1, spaceBetween: 30 }
  }
};

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, YouTubePlayerModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomeComponent {
  private portfolio = inject(PortfolioService);
  private zone = inject(NgZone);

  @ViewChild('swiperRef') swiperRef!: ElementRef<SwiperContainer>;

  // The projects shown in the slider, in this order.
  // Change the ids to feature other projects.
  featuredIds = [1, 4, 2, ];

  // Portfolio project -> slide
  slides: HeroSlide[] = this.featuredIds
    .map(id => this.portfolio.getById(id))
    .filter((p): p is PortfolioProject => !!p && p.gallery.length > 0)
    .map(p => ({
      id: p.id,
      title: p.title,
      subtitle: `${p.subcategory} · ${titleCase(p.place)}`,
      image: p.gallery[0],
      link: `/${p.category.toLowerCase()}/${p.id}` // /architecture/4 or /interior/2
    }));

  constructor() {
    // Runs only in the browser, after the first render (never during server rendering)
    afterNextRender(() => this.startSlider());
  }

  private startSlider(): void {
    // Swiper's autoplay keeps timers running forever. Started inside Angular's zone they stop
    // the app from ever becoming "stable", so hydration waits 10 seconds and logs NG0506.
    // Running Swiper outside the zone avoids that.
    this.zone.runOutsideAngular(() => {
      setTimeout(() => {
        const swiperEl = this.swiperRef.nativeElement;
        Object.assign(swiperEl, SWIPER_CONFIG);
        swiperEl.initialize();
      }, 50);
    });
  }

  // Methods to trigger slide changes from custom buttons
  nextSlide(): void {
    this.swiperRef.nativeElement.swiper.slideNext();
  }

  prevSlide(): void {
    this.swiperRef.nativeElement.swiper.slidePrev();
  }
}
