import { ChangeDetectorRef, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ChartDataset, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { MemberService } from '../../services/member-service';
import { EventService } from '../../services/event-service';
import { PublicationService } from '../../services/publication-service';
import { OutilService } from '../../services/outil-service';

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, MatIconModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  Nb_Members: number = 0;
  Nb_Events: number = 0;
  Nb_Articles: number = 0;
  Nb_Tools: number = 0;

  private colors = ['#bf0060', '#1e88e5', '#fb8c00', '#43a047', '#8e24aa'];

  types: string[] = [];
  chartLabels: string[] = [];
  chartData: ChartDataset<'doughnut'>[] = [{ label: 'Members', data: [] }];
  chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    cutout: '60%',
    plugins: {
      legend: { display: true, position: 'bottom' },
    },
  };

  barLabels: string[] = [];
  barData: ChartDataset<'bar'>[] = [{ label: 'Événements', data: [] }];
  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
    },
  };

  

  constructor(
    private memberService: MemberService,
    private eventService: EventService,
    private publicationService: PublicationService,
    private outilService: OutilService,
    private cdr: ChangeDetectorRef
  ) {
    this.publicationService.getAll().subscribe((list) => {
      this.Nb_Articles = list.length;
      this.cdr.detectChanges();
    });

    this.outilService.getAll().subscribe((list) => {
      this.Nb_Tools = list.length;
      this.cdr.detectChanges();
    });

    this.memberService.getAllMembers().subscribe({
      next: (members) => {
        this.Nb_Members = members.length;
        this.types = [...new Set(members.map((m) => m.type ?? 'etudiant'))];
        this.chartLabels = this.types.map((t) => (t === 'enseignant' ? 'Enseignants' : 'Étudiants'));

        const counts = this.types.map(
          (type) => members.filter((m) => m.type === type).length
        );

        this.chartData = [
          {
            label: 'Members',
            data: counts,
            backgroundColor: this.colors.slice(0, this.types.length),
            borderWidth: 0,
            hoverOffset: 8,
          },
        ];

        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erreur lors du chargement du dashboard', err),
    });

    this.eventService.getAllEvents().subscribe({
      next: (events) => {
        this.Nb_Events = events.length;

        // Barres : nombre d'événements par lieu
        const lieux = [...new Set(events.map((e) => e.lieu))];
        this.barLabels = lieux;
        this.barData = [
          {
            label: 'Événements',
            data: lieux.map((lieu) => events.filter((e) => e.lieu === lieu).length),
            backgroundColor: lieux.map((_, i) => this.colors[i % this.colors.length]),
            borderRadius: 8,
            maxBarThickness: 60,
          },
        ];

       
      

        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erreur lors du chargement des événements', err),
    });
  }
}