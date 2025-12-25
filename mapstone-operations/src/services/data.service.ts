
import { Injectable, signal, computed } from '@angular/core';

export interface Property {
  id: string;
  name: string;
  unitRef: string;
  type: string;
  address: string;
  status: 'Active' | 'Maintenance' | 'Inactive';
  img: string;
  permitNumber: string;
  owner: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  guestName: string;
  checkIn: string; // ISO Date string
  checkOut: string; // ISO Date string
  status: 'Confirmed' | 'Checked-in' | 'Completed' | 'Cancelled' | 'Pending';
  paymentStatus: 'Paid' | 'Pending' | 'Partial';
  totalAmount: number;
  source: 'Airbnb' | 'Booking.com' | 'Direct';
}

export interface Task {
  id: string;
  propertyId: string;
  type: 'Cleaning' | 'Maintenance';
  description: string;
  date: string;
  status: 'To Do' | 'In Progress' | 'Done';
  priority: 'High' | 'Normal' | 'Low';
  assignedTo: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Mock Properties
  private _properties = signal<Property[]>([
    { id: 'p1', name: 'Marina Heights Tower', unitRef: 'MH-1204', type: '2BR', address: 'Unit 1204, Marina Heights, Dubai Marina', status: 'Active', img: 'https://picsum.photos/400/300?random=1', permitNumber: 'DXB-1001', owner: 'Ahmed Al Maktoum' },
    { id: 'p2', name: 'The Palm Villa', unitRef: 'PV-005', type: 'Villa', address: 'Frond N, Palm Jumeirah', status: 'Active', img: 'https://picsum.photos/400/300?random=2', permitNumber: 'DXB-1002', owner: 'Sarah Jones' },
    { id: 'p3', name: 'Downtown Views', unitRef: 'DV-3401', type: '1BR', address: 'Downtown Views II, Downtown Dubai', status: 'Active', img: 'https://picsum.photos/400/300?random=3', permitNumber: 'DXB-1003', owner: 'Investment Group A' },
    { id: 'p4', name: 'JBR Beachfront', unitRef: 'JBR-502', type: 'Studio', address: 'Rimal 1, JBR', status: 'Maintenance', img: 'https://picsum.photos/400/300?random=4', permitNumber: 'DXB-1004', owner: 'Ahmed Al Maktoum' },
    { id: 'p5', name: 'Business Bay Executive', unitRef: 'BB-110', type: '1BR', address: 'Executive Towers, Business Bay', status: 'Active', img: 'https://picsum.photos/400/300?random=5', permitNumber: 'DXB-1005', owner: 'Khalid Bin S' },
  ]);

  // Mock Bookings
  private _bookings = signal<Booking[]>([
    { id: 'b1', propertyId: 'p1', guestName: 'Ilze K.', checkIn: '2024-05-10', checkOut: '2024-05-15', status: 'Completed', paymentStatus: 'Paid', totalAmount: 5200, source: 'Airbnb' },
    { id: 'b2', propertyId: 'p2', guestName: 'Mark Smith', checkIn: '2024-05-20', checkOut: '2024-05-25', status: 'Checked-in', paymentStatus: 'Paid', totalAmount: 12500, source: 'Direct' },
    { id: 'b3', propertyId: 'p3', guestName: 'Elena R.', checkIn: '2024-05-22', checkOut: '2024-05-28', status: 'Confirmed', paymentStatus: 'Pending', totalAmount: 4800, source: 'Booking.com' },
    { id: 'b4', propertyId: 'p1', guestName: 'John Doe', checkIn: '2024-06-01', checkOut: '2024-06-05', status: 'Confirmed', paymentStatus: 'Partial', totalAmount: 5500, source: 'Airbnb' },
    { id: 'b5', propertyId: 'p4', guestName: 'Maintenance Block', checkIn: '2024-05-18', checkOut: '2024-05-22', status: 'Cancelled', paymentStatus: 'Paid', totalAmount: 0, source: 'Direct' },
  ]);

  // Mock Tasks
  private _tasks = signal<Task[]>([
    { id: 't1', propertyId: 'p2', type: 'Cleaning', description: 'Checkout Clean', date: '2024-05-25', status: 'To Do', priority: 'Normal', assignedTo: 'Staff A' },
    { id: 't2', propertyId: 'p4', type: 'Maintenance', description: 'Fix AC Leak', date: '2024-05-19', status: 'In Progress', priority: 'High', assignedTo: 'Tech B' },
    { id: 't3', propertyId: 'p1', type: 'Cleaning', description: 'Deep Clean', date: '2024-05-15', status: 'Done', priority: 'Normal', assignedTo: 'Staff A' },
  ]);

  readonly properties = this._properties.asReadonly();
  readonly bookings = this._bookings.asReadonly();
  readonly tasks = this._tasks.asReadonly();

  // Derived State
  readonly activePropertiesCount = computed(() => this.properties().filter(p => p.status === 'Active').length);
  readonly occupiedCount = computed(() => {
    const today = new Date().toISOString().split('T')[0];
    return this.bookings().filter(b => b.checkIn <= today && b.checkOut >= today && b.status !== 'Cancelled').length;
  });
  
  readonly totalRevenue = computed(() => this.bookings().reduce((sum, b) => b.status !== 'Cancelled' ? sum + b.totalAmount : sum, 0));

  addBooking(booking: Booking) {
    this._bookings.update(bs => [...bs, booking]);
  }

  updateTaskStatus(taskId: string, status: Task['status']) {
    this._tasks.update(ts => ts.map(t => t.id === taskId ? { ...t, status } : t));
  }

  // Helper to get property name by ID
  getPropertyName(id: string): string {
    return this.properties().find(p => p.id === id)?.name || 'Unknown Property';
  }
}
