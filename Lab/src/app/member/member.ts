import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MemberService } from '../../services/member-service';
import { Member as MemberModel } from '../../Models/member';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-member',
  templateUrl: './member.html',
  styleUrl: './member.css',
  imports: [MatTableModule, CommonModule, MatButtonModule, MatIconModule, MatChipsModule,
            MatTooltipModule, RouterLink],
})
export class Member implements OnInit {
  displayedColumns: string[] = ['id', 'cin', 'nom', 'prenom', 'email', 'type', 'actions'];
  dataSource: MemberModel[] = [];

  constructor(
    private MS: MemberService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.MS.getAllMembers().subscribe({
      next: members => {
        this.dataSource = members;
        this.cdr.detectChanges();
      },
      error: err => {
        console.error('Erreur lors du chargement des membres', err);
        this.snack.open('Impossible de charger les membres (backend démarré ?)', 'OK', { duration: 4000 });
      }
    });
  }

  deleteMember(member: MemberModel) {
    this.dialog
      .open(ConfirmDialog, {
        width: '400px',
        data: {
          title: 'Supprimer le membre',
          message: `Voulez-vous vraiment supprimer « ${member.prenom} ${member.nom} » ?`,
          confirmText: 'Confirmer',
          cancelText: 'Annuler',
        },
      })
      .afterClosed()
      .subscribe(confirmed => {
        if (!confirmed) return;

        this.MS.deleteMember(member.id!).subscribe({
          next: () => {
            this.dataSource = this.dataSource.filter(m => m.id !== member.id);
            this.cdr.detectChanges();
            this.snack.open('Membre supprimé', 'OK', { duration: 3000 });
          },
          error: err => {
            console.error('Erreur lors de la suppression', err);
            this.snack.open(err.error?.erreur ?? 'Erreur lors de la suppression', 'OK', { duration: 4000 });
          }
        });
      });
  }
}