import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MemberService } from '../../services/member-service';
import { Member } from '../../Models/member';

@Component({
  selector: 'app-member-detail',
  imports: [DatePipe, RouterLink, MatCardModule, MatIconModule, MatButtonModule, MatListModule],
  templateUrl: './member-detail.html',
  styleUrl: './member-detail.css',
})
export class MemberDetail implements OnInit {
  member: Member | null = null;
  erreur = '';

  constructor(
    private MS: MemberService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    // Un seul appel : le backend récupère publications, outils et événements par Feign
    this.MS.getFullMember(id).subscribe({
      next: m => {
        this.member = m;
        this.cdr.detectChanges();
      },
      error: err => {
        this.erreur = err.error?.erreur ?? 'Membre introuvable';
        this.cdr.detectChanges();
      }
    });
  }
}