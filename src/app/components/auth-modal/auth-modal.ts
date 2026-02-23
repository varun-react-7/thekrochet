import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { UiService } from '../../services/ui';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth-modal.html',
  styleUrl: './auth-modal.css'
})
export class AuthModalComponent {
  private authService = inject(AuthService);
  uiService = inject(UiService);

  email = '';
  password = '';
  isRegistering = false;

  onSubmit() {
    if (this.isRegistering) {
      this.authService.register(this.email, this.password).then(() => {
        this.uiService.toggleAuth();
      }).catch((err: any) => alert(err.message));
    } else {
      this.authService.login(this.email, this.password).then(() => {
        this.uiService.toggleAuth();
      }).catch((err: any) => alert(err.message));
    }
  }

  toggleMode() {
    this.isRegistering = !this.isRegistering;
  }
}
