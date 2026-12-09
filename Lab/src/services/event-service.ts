import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EventModel } from '../Models/event';
import { apiUrl } from '../app/environment';

@Injectable({ providedIn: 'root' })
export class EventService {
  private url = `${apiUrl}/evenements`;

  constructor(private http: HttpClient) {}

  getAllEvents() {
    return this.http.get<EventModel[]>(this.url);
  }

  createEvent(e: EventModel) {
    return this.http.post<EventModel>(this.url, e);
  }

  updateEvent(id: number, e: EventModel) {
    return this.http.put<EventModel>(`${this.url}/${id}`, e);
  }

  deleteEvent(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
