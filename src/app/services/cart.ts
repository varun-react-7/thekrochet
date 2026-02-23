import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cart = signal<any[]>(JSON.parse(localStorage.getItem('krochetCart') || '[]'));

  addToCart(name: string, price: number) {
    const current = this.cart();
    this.cart.set([...current, { name, price }]);
    this.save();
  }

  removeItem(index: number) {
    const current = this.cart();
    current.splice(index, 1);
    this.cart.set([...current]);
    this.save();
  }

  getTotal() {
    return this.cart().reduce((acc, item) => acc + item.price, 0);
  }

  clearCart() {
    this.cart.set([]);
    this.save();
  }

  private save() {
    localStorage.setItem('krochetCart', JSON.stringify(this.cart()));
  }
}
