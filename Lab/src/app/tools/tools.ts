import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OutilService } from '../../services/outil-service';
import { MemberService } from '../../services/member-service';
import { toInputDate } from '../../services/date-util';
import { Outil } from '../../Models/outil';
import { Member } from '../../Models/member';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  imports: [DatePipe, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule,
            MatFormFieldModule, MatInputModule, MatMenuModule, MatTooltipModule],
  selector: 'app-tools',
  styleUrl: './tools.css',
  templateUrl: './tools.html',
})
export class Tools {
  outils = signal<Outil[]>([]);
  membres = signal<Member[]>([]);
  columns = ['id', 'source', 'date', 'actions'];

  showForm = signal(false);
  editId: number | null = null;
  form: Outil = this.empty();

  constructor(
    private OS: OutilService,
    private MS: MemberService,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {
    this.load();
    this.MS.getAllMembers().subscribe(m => this.membres.set(m));
  }

  load() {
    this.OS.getAll().subscribe({
      next: list => this.outils.set(list),
      error: () => this.snack.open('Impossible de charger les outils', 'OK', { duration: 4000 }),
    });
  }

  nouveau() {
    this.editId = null;
    this.form = this.empty();
    this.showForm.set(true);
  }

  modifier(o: Outil) {
    this.editId = o.id!;
    this.form = { ...o, date: toInputDate(o.date) };
    this.showForm.set(true);
  }

  annuler() {
    this.showForm.set(false);
  }

  enregistrer() {
    const req = this.editId ? this.OS.update(this.editId, this.form) : this.OS.create(this.form);
    req.subscribe({
      next: () => {
        this.snack.open('Outil enregistré', 'OK', { duration: 3000 });
        this.showForm.set(false);
        this.load();
      },
      error: () => this.snack.open("Erreur lors de l'enregistrement", 'OK', { duration: 4000 }),
    });
  }

  supprimer(o: Outil) {
    this.dialog
      .open(ConfirmDialog, {
        width: '400px',
        data: { title: "Supprimer l'outil", message: `Supprimer « ${o.source} » ?` },
      })
      .afterClosed()
      .subscribe(ok => {
        if (!ok) return;
        this.OS.delete(o.id!).subscribe({
          next: () => {
            this.outils.update(list => list.filter(x => x.id !== o.id));
            this.snack.open('Outil supprimé', 'OK', { duration: 3000 });
          },
          error: () => this.snack.open('Erreur lors de la suppression', 'OK', { duration: 4000 }),
        });
      });
  }

  /** Ajoute une ligne dans la table membre_outil (service membre). */
  affecter(o: Outil, m: Member) {
    this.MS.affecterOutil(m.id!, o.id!).subscribe({
      next: () => this.snack.open(`Outil affecté à ${m.prenom} ${m.nom}`, 'OK', { duration: 3000 }),
      error: err => this.snack.open(err.error?.erreur ?? "Erreur lors de l'affectation", 'OK', { duration: 4000 }),
    });
  }

  private empty(): Outil {
    return { source: '', date: null };
  }
}
