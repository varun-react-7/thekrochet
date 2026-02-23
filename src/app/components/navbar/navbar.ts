import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui';
import { take } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  themeService = inject(ThemeService);
  authService = inject(AuthService);
  uiService = inject(UiService);

  onProfileClick() {
    this.authService.user$.pipe(take(1)).subscribe(user => {
      if (user) {
        this.uiService.toggleSidebar();
      } else {
        this.uiService.toggleAuth();
      }
    });
  }
}
