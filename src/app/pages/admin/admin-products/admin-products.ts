import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../services/data';
import { Product } from '../../../models';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css'
})
export class AdminProductsComponent implements OnInit {
  private dataService = inject(DataService);

  products: Product[] = [];
  currentProduct: Partial<Product> = { name: '', price: 0, image: '', description: '' };
  isEditing = false;
  editId: string | null = null;

  ngOnInit() {
    this.dataService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  addProduct() {
    if (!this.currentProduct.name || !this.currentProduct.price) return;
    this.dataService.addProduct(this.currentProduct).then(() => {
      this.resetForm();
    });
  }

  startEdit(product: Product) {
    this.currentProduct = { ...product };
    this.editId = product.id!;
    this.isEditing = true;
  }

  updateProduct() {
      if (!this.editId) return;
      this.dataService.updateProduct(this.editId, this.currentProduct).then(() => {
          this.resetForm();
      });
  }

  cancelEdit() {
      this.resetForm();
  }

  deleteProduct(id: string) {
      if (confirm('Are you sure?')) {
          this.dataService.deleteProduct(id);
      }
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

  private resetForm() {
      this.currentProduct = { name: '', price: 0, image: '', description: '' };
      this.isEditing = false;
      this.editId = null;
  }
}
