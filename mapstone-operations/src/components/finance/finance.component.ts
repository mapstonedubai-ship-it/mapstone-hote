
import { Component, inject, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-finance',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './finance.component.html'
})
export class FinanceComponent {
  dataService = inject(DataService);

  // Mock monthly data
  monthlyData = [
    { month: 'Jan', revenue: 45000, expenses: 12000 },
    { month: 'Feb', revenue: 52000, expenses: 14500 },
    { month: 'Mar', revenue: 48000, expenses: 11000 },
    { month: 'Apr', revenue: 61000, expenses: 18000 },
    { month: 'May', revenue: 58000, expenses: 15500 },
  ];

  totalRevenue = computed(() => this.monthlyData.reduce((acc, curr) => acc + curr.revenue, 0));
  totalExpenses = computed(() => this.monthlyData.reduce((acc, curr) => acc + curr.expenses, 0));
  netProfit = computed(() => this.totalRevenue() - this.totalExpenses());

  // Simple bar height calc for template-only chart
  getMaxVal() {
    return Math.max(...this.monthlyData.map(d => d.revenue));
  }
  
  getBarHeight(val: number) {
    const max = this.getMaxVal();
    return (val / max) * 100;
  }
}
