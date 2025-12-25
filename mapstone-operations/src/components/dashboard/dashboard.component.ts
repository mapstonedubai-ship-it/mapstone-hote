
import { Component, inject, computed } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  dataService = inject(DataService);

  today = new Date().toISOString().split('T')[0];

  stats = computed(() => [
    { label: 'Total Revenue', value: this.dataService.totalRevenue(), icon: 'payments', color: 'bg-emerald-500' },
    { label: 'Occupancy Rate', value: Math.round((this.dataService.occupiedCount() / this.dataService.properties().length) * 100) + '%', icon: 'house', color: 'bg-blue-500' },
    { label: 'Active Units', value: this.dataService.activePropertiesCount() + '/' + this.dataService.properties().length, icon: 'apartment', color: 'bg-brand-500' },
    { label: 'Pending Tasks', value: this.dataService.tasks().filter(t => t.status !== 'Done').length, icon: 'cleaning_services', color: 'bg-rose-500' }
  ]);

  todaysArrivals = computed(() => 
    this.dataService.bookings().filter(b => b.checkIn === this.today)
  );

  todaysDepartures = computed(() => 
    this.dataService.bookings().filter(b => b.checkOut === this.today)
  );

  recentBookings = computed(() => 
    [...this.dataService.bookings()].sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime()).slice(0, 5)
  );

  getPropertyName(id: string) {
    return this.dataService.getPropertyName(id);
  }
}
