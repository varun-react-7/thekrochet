import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart';
import { UiService } from '../../services/ui';
import { AuthService } from '../../services/auth';
import { DataService } from '../../services/data';
import { take } from 'rxjs';

@Component({
  selector: 'app-cart-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart-modal.html',
  styleUrl: './cart-modal.css'
})
export class CartModalComponent {
  cartService = inject(CartService);
  uiService = inject(UiService);
  private authService = inject(AuthService);
  private dataService = inject(DataService);

  showShipping = false;
  shippingDetails = { name: '', insta: '', address: '' };

  continueToStore() {
    this.authService.user$.pipe(take(1)).subscribe(user => {
      if (user) {
        this.showShipping = true;
      } else {
        this.uiService.isCartOpen.set(false);
        this.uiService.isAuthOpen.set(true);
      }
    });
  }

  placeOrder() {
    this.authService.user$.pipe(take(1)).subscribe(user => {
        if (user) {
            this.dataService.placeOrder({
                customerName: this.shippingDetails.name,
                instagram: this.shippingDetails.insta,
                address: this.shippingDetails.address,
                items: this.cartService.cart(),
                total: this.cartService.getTotal(),
                status: 'Order Placed',
                userId: user.uid
            }).then(() => {
                alert('Order Placed Successfully!');
                this.cartService.clearCart();
                this.uiService.isCartOpen.set(false);
                this.showShipping = false;
            });
        }
    });
  }
}
