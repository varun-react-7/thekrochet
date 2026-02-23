import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { ContactComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { ProductsComponent } from './pages/products/products';
import { ReviewsComponent } from './pages/reviews/reviews';
import { AdminComponent } from './pages/admin/admin';
import { AdminProductsComponent } from './pages/admin/admin-products/admin-products';
import { AdminReviewsComponent } from './pages/admin/admin-reviews/admin-reviews';
import { AdminOrdersComponent } from './pages/admin/admin-orders/admin-orders';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'reviews', component: ReviewsComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'admin', 
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      { path: 'products', component: AdminProductsComponent },
      { path: 'reviews', component: AdminReviewsComponent },
      { path: 'orders', component: AdminOrdersComponent },
      { path: '', redirectTo: 'products', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
