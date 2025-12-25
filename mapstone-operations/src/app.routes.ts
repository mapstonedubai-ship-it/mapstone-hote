
import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PropertiesComponent } from './components/properties/properties.component';
import { BookingsComponent } from './components/bookings/bookings.component';
import { CalendarComponent } from './components/calendar/calendar.component';
import { OperationsComponent } from './components/operations/operations.component';
import { FinanceComponent } from './components/finance/finance.component';
import { AiAssistantComponent } from './components/ai-assistant/ai-assistant.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'properties', component: PropertiesComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'operations', component: OperationsComponent },
  { path: 'finance', component: FinanceComponent },
  { path: 'assistant', component: AiAssistantComponent },
];
