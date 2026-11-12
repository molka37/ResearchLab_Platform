import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MemberService } from '../../services/member-service';
import { Member } from '../../Models/member';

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
  ],
})
export class MemberForm implements OnInit {
  newMember: Omit<Member, 'id'> = {
    cin: 0,
    name: '',
    type: 'student',
    createDate: new Date().toLocaleDateString('fr-FR'),
  };
  memberId: string | null = null;

  constructor(
    private MS: MemberService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.memberId = this.route.snapshot.paramMap.get('id');
    if (this.memberId) {
      this.MS.getMemberById(this.memberId).subscribe({
        next: ({ id, ...member }) => {
          this.newMember = member;
          this.cdr.detectChanges();
        },
        error: err => console.error('Erreur lors du chargement du membre', err)
      });
    }
  }

  onSubmit() {
    const request = this.memberId
      ? this.MS.updateMember(this.memberId, this.newMember)
      : this.MS.createMember(this.newMember);

    request.subscribe({
      next: () => this.router.navigate(['/member']),
      error: err => console.error("Erreur lors de l'enregistrement du membre", err)
    });
  }
}