import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data';
import { CartService } from '../../services/cart';
import { Product } from '../../models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {
  private dataService = inject(DataService);
  private cartService = inject(CartService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';

  ngOnInit() {
    this.dataService.getProducts().subscribe(data => {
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

  openImg(images: any) {
    console.log('Open image modal', images);
  }
}
