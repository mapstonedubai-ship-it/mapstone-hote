
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './properties.component.html'
})
export class PropertiesComponent {
  dataService = inject(DataService);
}
