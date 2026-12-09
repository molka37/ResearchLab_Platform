import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PublicationService } from '../../services/publication-service';
import { MemberService } from '../../services/member-service';
import { toInputDate } from '../../services/date-util';
import { Publication } from '../../Models/publication';
import { Member } from '../../Models/member';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  imports: [DatePipe, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatMenuModule, MatTooltipModule],
  selector: 'app-articles',
  styleUrl: './articles.css',
  templateUrl: './articles.html',
})
export class Articles {
  publications = signal<Publication[]>([]);
  membres = signal<Member[]>([]);
  columns = ['id', 'titre', 'type', 'date', 'liens', 'actions'];

  showForm = signal(false);
  editId: number | null = null;
  form: Publication = this.empty();

  constructor(
    private PS: PublicationService,
    private MS: MemberService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {
    this.load();
    this.MS.getAllMembers().subscribe(m => this.membres.set(m));
  }

  load() {
    this.PS.getAll().subscribe({
      next: list => this.publications.set(list),
      error: () => this.snack.open('Impossible de charger les publications', 'OK', { duration: 4000 }),
    });
  }

  nouveau() {
    this.editId = null;
    this.form = this.empty();
    this.showForm.set(true);
  }

  modifier(p: Publication) {
    this.editId = p.id!;
    this.form = { ...p, date: toInputDate(p.date) };
    this.showForm.set(true);
  }

  annuler() {
    this.showForm.set(false);
  }

  enregistrer() {
    const req = this.editId ? this.PS.update(this.editId, this.form) : this.PS.create(this.form);
    req.subscribe({
      next: () => {
        this.snack.open('Publication enregistrée', 'OK', { duration: 3000 });
        this.showForm.set(false);
        this.load();
      },
      error: () => this.snack.open("Erreur lors de l'enregistrement", 'OK', { duration: 4000 }),
    });
  }

  supprimer(p: Publication) {
    this.dialog
      .open(ConfirmDialog, {
        width: '400px',
        data: { title: 'Supprimer la publication', message: `Supprimer « ${p.titre} » ?` },
      })
      .afterClosed()
      .subscribe(ok => {
        if (!ok) return;
        this.PS.delete(p.id!).subscribe({
          next: () => {
            this.publications.update(list => list.filter(x => x.id !== p.id));
            this.snack.open('Publication supprimée', 'OK', { duration: 3000 });
          },
          error: () => this.snack.open('Erreur lors de la suppression', 'OK', { duration: 4000 }),
        });
      });
  }

  /** Ajoute une ligne dans la table membre_publication (service membre). */
  affecter(p: Publication, m: Member) {
    this.MS.affecterPublication(m.id!, p.id!).subscribe({
      next: () => this.snack.open(`${m.prenom} ${m.nom} est auteur de « ${p.titre} »`, 'OK', { duration: 3000 }),
      error: err => this.snack.open(err.error?.erreur ?? "Erreur lors de l'affectation", 'OK', { duration: 4000 }),
    });
  }

  private empty(): Publication {
    return { type: 'article', titre: '', lien: '', date: null, sourcepdf: '' };
  }
}
