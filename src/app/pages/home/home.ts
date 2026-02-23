import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data';
import { CartService } from '../../services/cart';
import { Product } from '../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  private dataService = inject(DataService);
  private cartService = inject(CartService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';

  ngOnInit() {
    this.dataService.getProducts().subscribe(data => {
      console.log('Products loaded:', data);
      this.products = data;
      this.filteredProducts = data;
    });
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(p => 
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product.name, product.price);
  }

  openCustomOrder() {
     const msg="I want to make a custom order and my requirement is...";
     navigator.clipboard.writeText(msg).catch(()=>{});
     window.open("https://ig.me/m/thekrochet_","_blank");
  }

  getFirstImage(product: Product): string {
    let img = '';
    if (product.images && product.images.length > 0) img = product.images[0];
    else if (Array.isArray(product.image)) img = product.image[0];
    else if (typeof product.image === 'string' && product.image.includes(',')) {
      img = product.image.split(',')[0].trim();
    } else {
      img = product.image || '';
    }
    
    if (typeof img === 'string') {
      return img.replace(/['"]+/g, '').trim();
    }
    return img;
  }

  getProductImages(product: Product): string[] {
    let imgs: string[] = [];
    if (product.images && product.images.length > 0) imgs = product.images;
    else if (Array.isArray(product.image)) imgs = product.image;
    else if (typeof product.image === 'string' && product.image.includes(',')) {
      imgs = product.image.split(',').map(u => u.trim());
    } else if (product.image) {
      imgs = [product.image];
    }
    
    return imgs.map(url => (typeof url === 'string' ? url.replace(/['"]+/g, '').trim() : url));
  }

  scrollToShop() {
    document.getElementById('shopSection')?.scrollIntoView({ behavior: 'smooth' });
  }

  openImg(images: any) {
    // This will be implemented with a dialog/modal component
    console.log('Open image modal', images);
  }
}
