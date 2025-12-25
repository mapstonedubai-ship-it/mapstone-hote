
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './operations.component.html'
})
export class OperationsComponent {
  dataService = inject(DataService);

  getPropertyName(id: string) {
    return this.dataService.getPropertyName(id);
  }

  toggleTask(taskId: string, currentStatus: string) {
    const newStatus = currentStatus === 'Done' ? 'To Do' : 'Done';
    this.dataService.updateTaskStatus(taskId, newStatus);
  }
}
