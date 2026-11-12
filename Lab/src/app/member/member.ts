import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MemberService } from '../../services/member-service';
import { Member as MemberModel } from '../../Models/member';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
@Component({
  selector: 'app-member',
  templateUrl: './member.html',
  styleUrl: './member.css',
  imports: [MatTableModule, CommonModule, MatButtonModule, MatIconModule, RouterLink],
})
export class Member implements OnInit {
  displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'createDate', 'actions'];
  dataSource: MemberModel[] = [];

  constructor(
    private MS: MemberService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.MS.getAllMembers().subscribe({
      next: members => {
        this.dataSource = members;
        this.cdr.detectChanges();
      },
      error: err => console.error('Erreur lors du chargement des membres', err)
    });
  }

  deleteMember(member: MemberModel) {
    this.dialog
      .open(ConfirmDialog, {
        width: '400px',
        data: {
          title: 'Supprimer le membre',
          message: `Voulez-vous vraiment supprimer « ${member.name} » ?`,
          confirmText: 'Confirmer',
          cancelText: 'Annuler',
        },
      })
      .afterClosed()
      .subscribe(confirmed => {
        if (!confirmed) return;

        this.MS.deleteMember(member.id).subscribe({
          next: () => {
            this.dataSource = this.dataSource.filter(m => m.id !== member.id);
            this.cdr.detectChanges();
          },
          error: err => console.error('Erreur lors de la suppression', err)
        });
      });
  }
}