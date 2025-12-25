
import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.component.html'
})
export class CalendarComponent {
  dataService = inject(DataService);
  
  // Simple 14 day calendar for demo
  days = Array.from({length: 14}, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      date: d,
      iso: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate()
    };
  });

  getBookingFor(propertyId: string, date: string) {
    return this.dataService.bookings().find(b => 
      b.propertyId === propertyId && 
      b.checkIn <= date && 
      b.checkOut > date && 
      b.status !== 'Cancelled'
    );
  }

  isStart(propertyId: string, date: string) {
    const b = this.getBookingFor(propertyId, date);
    return b?.checkIn === date;
  }
}
