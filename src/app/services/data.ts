import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, deleteDoc, updateDoc, query, orderBy, where } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Product, Review, Order } from '../models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private firestore = inject(Firestore);

  getProducts(): Observable<Product[]> {
    const productsRef = collection(this.firestore, 'products');
    const q = query(productsRef, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Product[]>;
  }

  addProduct(product: any) {
    const productsRef = collection(this.firestore, 'products');
    return addDoc(productsRef, { ...product, createdAt: new Date() });
  }

  updateProduct(id: string, product: any) {
    const productDocRef = doc(this.firestore, `products/${id}`);
    return updateDoc(productDocRef, product);
  }

  deleteProduct(id: string) {
    const productDocRef = doc(this.firestore, `products/${id}`);
    return deleteDoc(productDocRef);
  }

  getReviews(): Observable<Review[]> {
    const reviewsRef = collection(this.firestore, 'reviews');
    const q = query(reviewsRef, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Review[]>;
  }

  addReview(review: Partial<Review>) {
    const reviewsRef = collection(this.firestore, 'reviews');
    return addDoc(reviewsRef, { ...review, createdAt: new Date() });
  }

  deleteReview(id: string) {
    const reviewDocRef = doc(this.firestore, `reviews/${id}`);
    return deleteDoc(reviewDocRef);
  }

  getOrders(): Observable<Order[]> {
    const ordersRef = collection(this.firestore, 'orders');
    const q = query(ordersRef, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Order[]>;
  }

  getUserOrders(userId: string): Observable<Order[]> {
    const ordersRef = collection(this.firestore, 'orders');
    const q = query(ordersRef, where('userId', '==', userId)); // orderBy here might require index
    return collectionData(q, { idField: 'id' }) as Observable<Order[]>;
  }

  placeOrder(order: Partial<Order>) {
    const ordersRef = collection(this.firestore, 'orders');
    return addDoc(ordersRef, { ...order, createdAt: new Date() });
  }

  updateOrderStatus(id: string, status: string) {
    const orderDocRef = doc(this.firestore, `orders/${id}`);
    return updateDoc(orderDocRef, { status });
  }

  deleteOrder(id: string) {
      const orderDocRef = doc(this.firestore, `orders/${id}`);
      return deleteDoc(orderDocRef);
  }
}
