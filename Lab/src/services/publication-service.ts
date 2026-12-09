import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Publication } from '../Models/publication';
import { apiUrl } from '../app/environment';

@Injectable({ providedIn: 'root' })
export class PublicationService {
  private url = `${apiUrl}/publications`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Publication[]>(this.url);
  }

  create(p: Publication) {
    return this.http.post<Publication>(this.url, p);
  }

  update(id: number, p: Publication) {
    return this.http.put<Publication>(`${this.url}/${id}`, p);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
