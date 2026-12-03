import { Injectable } from '@angular/core';
import { BehaviorSubject,map } from 'rxjs';
import { Project } from '../../util/project.modal';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private readonly _projects = new BehaviorSubject<Project[]>([
    // paste your manual list here
    {
      id: 1, name: 'Murugavilas', location: 'Chennai', category: 'architecture', subcategory: 'hospitality', client: 'Rama', area: 2400, year: 2023, video: 'https://www.youtube.com/shorts/PVrYMT2cBHo', description: 'Here’s a glimpse of the living room decor from our recently completed 3 BHK premium interior at Wadhwa Atmosphere, Mulund, designed by Surekh Interior. Stay tuned for more!', status: 'ongoing',
      images: [
        'images/img1.jpg',
        'images/img2.jpg'
      ]    },
    { id: 2, name: 'Mullai', location: 'Namakkal', category: 'interior', status: 'completed' },
    { id: 3, name: 'Thodi', location: 'Trichy', category: 'architecture', status: 'ongoing' },
    { id: 4, name: 'Vasantham', location: 'Trichy', category: 'architecture', status: 'ongoing' },
    { id: 5, name: 'Greenpark', location: 'Namakkal', category: 'architecture', status: 'ongoing' },
    { id: 6, name: 'Bharathikudil', location: 'Trichy', category: 'architecture', status: 'ongoing' },
    { id: 7, name: 'Rojapalace', location: 'Madurai', category: 'interior', status: 'Completed' },
    { id: 8, name: 'Thendral', location: 'Trichy', category: 'architecture', status: 'ongoing' },
    { id: 9, name: 'Ramnagar', location: 'Krishnagiri', category: 'interior', status: 'Completed' }
  ]);

  readonly projects$ = this._projects.asObservable();
  readonly count$ = this.projects$.pipe(map(list => list.length));
  getAll(): Project[] {
    return this._projects.value;
  }
  getCount(): number {
    return this._projects.value.length;
  }
  getById(id: number): Project | undefined {
    return this._projects.value.find(p => p.id === id);
  }

  add(project: Omit<Project, 'id'>) {
    const list = this._projects.value;
    const nextId = list.length ? Math.max(...list.map(p => p.id)) + 1 : 1;
    this._projects.next([...list, { ...project, id: nextId }]);
  }

  update(id: number, changes: Partial<Project>) {
    this._projects.next(
      this._projects.value.map(p => (p.id === id ? { ...p, ...changes } : p))
    );
  }

  delete(id: number) {
    this._projects.next(this._projects.value.filter(p => p.id !== id));
  }

  constructor() { }
}
