import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../components/user-list/user-list.component';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  searchUsers(term: string): Observable<User[]> {
    const q = term.trim();
    return this.http.get<User[]>(`${this.apiUrl}?name_like=${encodeURIComponent(q)}`);
  }
}
