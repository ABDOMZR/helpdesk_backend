import { Component, OnInit, inject, signal } from '@angular/core';
import { Ticket } from '../../models/helpdesk';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-tickets',
  templateUrl: './tickets.component.html'
})
export class TicketsComponent implements OnInit {
  private service = inject(TicketService);
  tickets = signal<Ticket[]>([]);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.service.list().subscribe({
      next: tickets => {
        this.tickets.set(tickets);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Chargement impossible');
        this.loading.set(false);
      }
    });
  }
}
