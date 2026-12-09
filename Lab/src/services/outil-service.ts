import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Outil } from '../Models/outil';
import { apiUrl } from '../app/environment';

@Injectable({ providedIn: 'root' })
export class OutilService {
  private url = `${apiUrl}/outils`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Outil[]>(this.url);
  }

  create(o: Outil) {
    return this.http.post<Outil>(this.url, o);
  }

  update(id: number, o: Outil) {
    return this.http.put<Outil>(`${this.url}/${id}`, o);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
