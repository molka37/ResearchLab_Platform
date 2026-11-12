import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { EventService } from '../../services/event-service';
import { EventModel } from '../../Models/event';

@Component({
  selector: 'app-events',
  imports: [MatCardModule, MatIconModule, DatePipe],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  events = signal<EventModel[]>([]);

  constructor(private eventService: EventService) {
    this.eventService.getAllEvents().subscribe({
      next: events => this.events.set(events),
      error: err => console.error('Erreur lors du chargement des événements', err),
    });
  }
}