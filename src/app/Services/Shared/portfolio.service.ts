import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
export interface PortfolioProject {
  id: number;
  title: string;
  client: string;
  content: string;
  category: string;
  subcategory: string;
  place: string;
  area: string;
  dateofCompletion: string;
  status: string;
  gallery: string[];
  video: string; // YouTube video id, leave '' when the project has no video
  
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private projects: PortfolioProject[] = [
    {
      id: 1,
      title: 'Mullai circle',
      client:'Rama',
      content: 'A 100 acre development with 7 storeyed residential buildings, villas, school, temple, club, bachelors hostel, studio apartments & hospital A 100 acre development with 7 storeyed residential buildings, villas, school, temple',
      category: 'Architecture',
      subcategory: 'Cultural',
      place: 'Mumbai',
      area: '1200 sqft',
      dateofCompletion: '2025',
      status: 'Completed',
      gallery: ['images/img1.jpg', 'images/img2.jpg'],
      video: 'h3E2SN8vuJs'
    },
    {
      id: 2,
      title: 'RK Enterprise',
      client: 'Suja',
      content: 'A composition of coloured cuboids create this sculptural residential project. Studios 90 is a simple, energy efficient residential building that responds to its site, the climate of the location & alludes to the culture & social aspects of the users.',
      category: 'Interior',
      subcategory: 'Office',
      place: 'Pune',
      area: '4200sqft',
      dateofCompletion: '2025',
      status: 'Completed',
      gallery: ['images/img3.jpg'],
      video: 'h3E2SN8vuJs'
    },
    {
      id: 3,
      title: 'GreenPark',
      client: 'Ramya',
      content: 'A composition of coloured cuboids create this sculptural residential project. Studios 90 is a simple, energy efficient residential building that responds to its site, the climate of the location & alludes to the culture & social aspects of the users.',
      category: 'Interior',
      subcategory: 'Gated community',
      place: 'Namakkal',
      area: '4200sqft',
      dateofCompletion: '2020',
      status: 'Completed',
      gallery: ['images/greenpark.jpg'],
      video: 'h3E2SN8vuJs'
    },
    {
      id: 4,
      title: 'Thodi sarangi',
      client: 'Ashwik',
      content: 'A composition of coloured cuboids create this sculptural residential project. Studios 90 is a simple, energy efficient residential building that responds to its site, the climate of the location & alludes to the culture & social aspects of the users.',
      category: 'Architecture',
      subcategory: 'Cultural',
      place: 'Trichy',
      area: '1200sqft',
      dateofCompletion: '2025',
      status: 'Completed',
      gallery: ['images/img4.jpg', 'images/img5.jpg'],
      video: 'h3E2SN8vuJs'
    },
    {
      id: 5,
      title: 'ABC',
      client: 'Sunny',
      content: 'A composition of coloured cuboids create this sculptural residential project. Studios 90 is a simple, energy efficient residential building that responds to its site, the climate of the location & alludes to the culture & social aspects of the users.',
      category: 'Architecture',
      subcategory: 'Hospitality',
      place: 'Trichy',
      area: '1200sqft',
      dateofCompletion: '2025',
      status: 'Completed',
      gallery: ['images/img4.jpg', 'images/img5.jpg'],
      video: 'h3E2SN8vuJs'
    },
    {
      id: 7,
      title: 'Manchirevula,',
      client: 'bunny',
      content: 'A composition of coloured cuboids create this sculptural residential project. Studios 90 is a simple, energy efficient residential building that responds to its site, the climate of the location & alludes to the culture & social aspects of the users.',
      category: 'Architecture',
      subcategory: 'Hospitality',
      place: 'Hyderabad',
      area: '1200sqft',
      dateofCompletion: '2026',
      status: 'Ongoing',
      gallery: ['images/img7.jpg'],
      video: 'h3E2SN8vuJs'
    }
  ];
  private readonly stream = new BehaviorSubject<PortfolioProject[]>([...this.projects]);

  /** Emits the full list again whenever a project is added, edited or deleted. */
  readonly projects$ = this.stream.asObservable();
  getAll(): PortfolioProject[] {
    return [...this.projects];
  }

  getById(id: number): PortfolioProject | undefined {
    return this.projects.find(p => p.id === id);
  }

  getByCategory(category: string): PortfolioProject[] {
    return this.projects.filter(p => p.category === category);
  }
  add(project: Omit<PortfolioProject, 'id'>): PortfolioProject {
    const id = this.projects.length ? Math.max(...this.projects.map(p => p.id)) + 1 : 1;
    const created: PortfolioProject = { ...project, id };
    this.projects = [...this.projects, created];
    this.stream.next(this.getAll());
    return created;
  }

  update(id: number, changes: Partial<Omit<PortfolioProject, 'id'>>): void {
    this.projects = this.projects.map(p => (p.id === id ? { ...p, ...changes } : p));
    this.stream.next(this.getAll());
  }

  delete(id: number): void {
    this.projects = this.projects.filter(p => p.id !== id);
    this.stream.next(this.getAll());
  }
}
