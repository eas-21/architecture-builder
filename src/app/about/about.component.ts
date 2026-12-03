import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HeaderComponent } from '../shared/header/header.component';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { NgFor } from '@angular/common';
import { YouTubePlayerModule } from '@angular/youtube-player';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
@Component({
  selector: 'app-about',
  imports: [MatCardModule, MatListModule, HeaderComponent,
    MatIconModule, NgFor, YouTubePlayerModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class AboutComponent {
  videoId = 'h3E2SN8vuJs';
  videoID :string= 'Fs1bHp0mHAI'
  videoUrl: string = "https://www.youtube.com/embed/Fs1bHp0mHAI?rel=0";
  breakpoints = {
    0: { slidesPerView: 1, spaceBetween: 16 },
    768: { slidesPerView: 2, spaceBetween: 20 },
    1100: { slidesPerView: 3, spaceBetween: 24 }
  };
  testimonials = [
    {
      name: 'Sendoor',
      job: 'Research Scientist',
      project: 'Interior, Trichy',
      image: 'images/others/face1.jpg',
      quote: 'Our 3 BHK was finished on schedule, and the living room turned out better than the 3D design.'
    },
    {
      name: 'Jeeva',
      job: 'General Physician',
      project: 'Architecture, Namakkal',
      image: 'images/others/face2.jpg',
      quote: 'Replace this with what Jeeva actually said about the project.'
    },
    {
      name: 'Sangeetha',
      job: 'Teacher',
      project: 'Interior, Trichy',
      image: 'images/others/face3.jpg',
      quote: 'Replace this with what Sangeetha actually said about the project.'
    },
    {
      name: 'Aruna',
      job: 'Teacher',
      project: 'Interior, Madurai',
      image: 'images/others/face4.jpg',
      quote: 'Replace this with what Aruna actually said about the project.'
    },
    {
      name: 'Kirthiga',
      job: 'Doctor',
      project: 'Architecture, Chennai',
      image: 'images/others/face5.jpg',
      quote: 'Replace this with what Kirthiga actually said about the project.'
    }
  ];
  services = [
    { icon: 'home', title: 'Architectural Design', description: 'Tailored solutions for unique spaces.' },
    { icon: 'build', title: 'Construction Management', description: 'Seamless execution from blueprint to reality.' },
    { icon: 'eco', title: 'Sustainable Building', description: 'Eco-friendly practices for future generations.' },
    { icon: 'style', title: 'Interior Design', description: 'Aesthetics harmonized with practicality.' },
    { icon: 'groups', title: 'Client Collaboration', description: 'Transparent communication and teamwork.' },
    { icon: 'architecture', title: 'Urban Planning', description: 'Designing sustainable cities for tomorrow.' }
  ];
  reasons = [
    { icon: 'groups', title: 'Client-Focused', description: 'Transparent collaboration and personalized solutions.' },
    { icon: 'engineering', title: 'Expert Team', description: 'Experienced architects and engineers delivering excellence.' },
    { icon: 'verified', title: 'Quality Commitment', description: 'Uncompromising standards in design and construction.' },
    { icon: 'eco', title: 'Sustainability', description: 'Eco-friendly practices for future generations.' },
    { icon: 'schedule', title: 'On-Time Delivery', description: 'Efficient project management ensures timely completion.' },
    { icon: 'support', title: 'Trusted Support', description: 'Dedicated assistance throughout your journey.' }
  ];
  safeSrc: SafeResourceUrl;
  safeVideoUrl: SafeResourceUrl;
  constructor(private sanitizer: DomSanitizer) {
    this.safeSrc = this.sanitizer.bypassSecurityTrustResourceUrl("https://www.youtube.com/embed/h3E2SN8vuJs?rel=0");
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.videoUrl);
}
}
