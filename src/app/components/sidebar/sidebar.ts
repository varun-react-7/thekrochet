import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { DataService } from '../../services/data';
import { UiService } from '../../services/ui';
import { Order } from '../../models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
  authService = inject(AuthService);
  private dataService = inject(DataService);
  uiService = inject(UiService);

  orders: Order[] = [];

  constructor() {
    this.authService.user$.subscribe(user => {
      if (user) {
        this.dataService.getUserOrders(user.uid).subscribe(orders => {
          this.orders = orders;
        });
      }
    });
  }

  logout() {
    this.authService.logout().then(() => this.uiService.isSidebarOpen.set(false));
  }

  getAvatar(email: string | null) {
      return email ? email[0].toUpperCase() : '?';
  }
}
