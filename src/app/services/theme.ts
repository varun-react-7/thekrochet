import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDark = signal<boolean>(localStorage.getItem('theme') !== 'light');

  constructor() {
    this.applyTheme();
  }

  toggleTheme() {
    this.isDark.set(!this.isDark());
    localStorage.setItem('theme', this.isDark() ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() {
    if (this.isDark()) {
      document.body.classList.add('dark');
      document.body.classList.add('dark-mode'); // For admin consistency
    } else {
      document.body.classList.remove('dark');
      document.body.classList.remove('dark-mode');
    }
  }
}
