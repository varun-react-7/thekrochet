import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiService {
  isSidebarOpen = signal(false);
  isCartOpen = signal(false);
  isAuthOpen = signal(false);

  toggleSidebar() { this.isSidebarOpen.set(!this.isSidebarOpen()); }
  toggleCart() { this.isCartOpen.set(!this.isCartOpen()); }
  toggleAuth() { this.isAuthOpen.set(!this.isAuthOpen()); }

  closeAll() {
    this.isSidebarOpen.set(false);
    this.isCartOpen.set(false);
    this.isAuthOpen.set(false);
  }
}
