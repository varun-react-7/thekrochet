import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../services/data';
import { Order } from '../../../models';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css'
})
export class AdminOrdersComponent implements OnInit {
  private dataService = inject(DataService);
  orders: Order[] = [];

  ngOnInit() {
    this.dataService.getOrders().subscribe(data => {
      this.orders = data;
    });
  }

  updateStatus(id: string, event: any) {
    const status = event.target.value;
    this.dataService.updateOrderStatus(id, status);
  }

  deleteOrder(id: string) {
    if (confirm('Delete this order?')) {
      this.dataService.deleteOrder(id);
    }
  }
}
