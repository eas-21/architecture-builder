import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../../util/user';
@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private serviceUrl = 'https://dummyjson.com/users'
  constructor(public httpClient: HttpClient) { }
  getUsers(): Observable<User[]> {
    return this.httpClient
      .get(this.serviceUrl)
      .pipe<User[]>(map((data: any) => data.users));
  }
  updateUser(user: User): Observable<User> {
    return this.httpClient.patch<User>(`${this.serviceUrl}/${user.id}`, user);
  }

  addUser(user: User): Observable<User> {
    return this.httpClient.post<User>(`${this.serviceUrl}/add`, user);
  }
  deleteUser(id: number): Observable<User> {
    return this.httpClient.delete<User>(`${this.serviceUrl}/${id}`);
  }
}
