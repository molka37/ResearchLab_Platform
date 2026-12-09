import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap, of } from 'rxjs';
import { MemberService } from '../../services/member-service';
import { Member, MemberType } from '../../Models/member';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.html',
  styleUrl: './member-form.css',
  imports: [
    FormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatButtonToggleModule,
  ],
})
export class MemberForm implements OnInit {
  type: MemberType = 'etudiant';
  newMember: Member = this.emptyMember();
  memberId: number | null = null;

  enseignants: Member[] = [];
  encadrantId: number | null = null;

  constructor(
    private MS: MemberService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    // Liste des enseignants pour choisir l'encadrant d'un étudiant
    this.MS.getEnseignants().subscribe(list => {
      this.enseignants = list;
      this.cdr.detectChanges();
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.memberId = Number(id);
      this.MS.getMemberById(id).subscribe({
        next: m => {
          this.type = m.type!;
          this.newMember = {
            ...m,
            password: '',
            dateNaissance: this.toInputDate(m.dateNaissance),
            dateInscription: this.toInputDate(m.dateInscription),
          };
          this.encadrantId = m.encadrant?.id ?? null;
          this.cdr.detectChanges();
        },
        error: err => console.error('Erreur lors du chargement du membre', err)
      });
    }
  }

  onSubmit() {
    const request = this.memberId
      ? this.MS.updateMember(this.type, this.memberId, this.newMember)
      : this.MS.createMember(this.type, this.newMember);

    request
      .pipe(
        // Étudiant : affecter l'encadrant choisi (endpoint dédié côté Spring)
        switchMap(saved =>
          this.type === 'etudiant' && this.encadrantId
            ? this.MS.affecterEncadrant(saved.id!, this.encadrantId)
            : of(saved)
        )
      )
      .subscribe({
        next: () => {
          this.snack.open('Membre enregistré', 'OK', { duration: 3000 });
          this.router.navigate(['/member']);
        },
        error: err => {
          console.error("Erreur lors de l'enregistrement du membre", err);
          // 409 : "CIN ou email déjà utilisé" (GlobalExceptionHandler du backend)
          this.snack.open(err.error?.erreur ?? "Erreur lors de l'enregistrement", 'OK', { duration: 5000 });
        }
      });
  }

  private emptyMember(): Member {
    return {
      cin: '', nom: '', prenom: '', email: '', password: '',
      dateNaissance: null,
      grade: '', etablissement: '',
      diplome: '', sujet: '', dateInscription: null,
    };
  }

  /**
   * Spring renvoie "2026-01-09T23:00:00.000Z" (minuit heure de Tunis, écrit en UTC).
   * On reconvertit en date locale "yyyy-MM-dd" pour le champ <input type="date">.
   */
  private toInputDate(value?: string | null): string | null {
    if (!value) return null;
    const d = new Date(value);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }
}