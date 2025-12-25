
import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { DataService } from '../../services/data.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './bookings.component.html'
})
export class BookingsComponent {
  dataService = inject(DataService);
  searchTerm = '';

  filterBookings() {
    return this.dataService.bookings().filter(b => 
      b.guestName.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
      this.dataService.getPropertyName(b.propertyId).toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  getPropertyName(id: string) {
    return this.dataService.getPropertyName(id);
  }
}
