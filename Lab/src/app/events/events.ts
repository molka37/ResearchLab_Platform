import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EventService } from '../../services/event-service';
import { MemberService } from '../../services/member-service';
import { toInputDate } from '../../services/date-util';
import { EventModel } from '../../Models/event';
import { Member } from '../../Models/member';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-events',
  imports: [DatePipe, FormsModule, MatCardModule, MatIconModule, MatButtonModule, MatFormFieldModule,
            MatInputModule, MatMenuModule, MatTooltipModule],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  events = signal<EventModel[]>([]);
  membres = signal<Member[]>([]);

  showForm = signal(false);
  editId: number | null = null;
  form: EventModel = this.empty();

  constructor(
    private eventService: EventService,
    private MS: MemberService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {
    this.load();
    this.MS.getAllMembers().subscribe(m => this.membres.set(m));
  }

  load() {
    this.eventService.getAllEvents().subscribe({
      next: events => this.events.set(events),
      error: err => {
        console.error('Erreur lors du chargement des événements', err);
        this.snack.open('Impossible de charger les événements', 'OK', { duration: 4000 });
      },
    });
  }

  nouveau() {
    this.editId = null;
    this.form = this.empty();
    this.showForm.set(true);
  }

  modifier(e: EventModel) {
    this.editId = e.id!;
    this.form = { ...e, date: toInputDate(e.date) };
    this.showForm.set(true);
  }

  annuler() {
    this.showForm.set(false);
  }

  enregistrer() {
    const req = this.editId
      ? this.eventService.updateEvent(this.editId, this.form)
      : this.eventService.createEvent(this.form);
    req.subscribe({
      next: () => {
        this.snack.open('Événement enregistré', 'OK', { duration: 3000 });
        this.showForm.set(false);
        this.load();
      },
      error: () => this.snack.open("Erreur lors de l'enregistrement", 'OK', { duration: 4000 }),
    });
  }

  supprimer(e: EventModel) {
    this.dialog
      .open(ConfirmDialog, {
        width: '400px',
        data: { title: "Supprimer l'événement", message: `Supprimer « ${e.titre} » ?` },
      })
      .afterClosed()
      .subscribe(ok => {
        if (!ok) return;
        this.eventService.deleteEvent(e.id!).subscribe({
          next: () => {
            this.events.update(list => list.filter(x => x.id !== e.id));
            this.snack.open('Événement supprimé', 'OK', { duration: 3000 });
          },
          error: () => this.snack.open('Erreur lors de la suppression', 'OK', { duration: 4000 }),
        });
      });
  }

  /** Ajoute une ligne dans la table membre_evenement (service membre). */
  inscrire(e: EventModel, m: Member) {
    this.MS.affecterEvenement(m.id!, e.id!).subscribe({
      next: () => this.snack.open(`${m.prenom} ${m.nom} inscrit à « ${e.titre} »`, 'OK', { duration: 3000 }),
      error: err => this.snack.open(err.error?.erreur ?? "Erreur lors de l'inscription", 'OK', { duration: 4000 }),
    });
  }

  private empty(): EventModel {
    return { titre: '', date: null, lieu: '' };
  }
}
