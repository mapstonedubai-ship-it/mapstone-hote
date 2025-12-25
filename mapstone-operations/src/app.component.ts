
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './app.component.html',
  styles: []
})
export class AppComponent {
  menuItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Properties', icon: 'apartment', route: '/properties' },
    { label: 'Bookings', icon: 'book_online', route: '/bookings' },
    { label: 'Calendar', icon: 'calendar_month', route: '/calendar' },
    { label: 'Operations', icon: 'cleaning_services', route: '/operations' },
    { label: 'Finance', icon: 'payments', route: '/finance' },
    { label: 'Mapstone AI', icon: 'smart_toy', route: '/assistant' },
  ];
}
