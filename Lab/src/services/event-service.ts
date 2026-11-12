import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EventModel } from '../Models/event';

@Injectable({ providedIn: 'root' })
export class EventService {
  constructor(private http: HttpClient) {}

  getAllEvents() {
    return this.http.get<EventModel[]>('http://localhost:3000/events');
  }
}