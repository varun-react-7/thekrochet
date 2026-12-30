# TheKrochet

A modern storefront and admin web application for **TheKrochet**, showcasing handmade crochet wearables, home décor, and custom orders. Built with **Angular 21** and **Firebase** (Authentication & Cloud Firestore).

![Angular](https://img.shields.io/badge/Angular-21-dd0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-11-ffca28?logo=firebase&logoColor=black)
![Vitest](https://img.shields.io/badge/Vitest-4-6e9f18?logo=vitest&logoColor=white)

## Features

### Storefront
- **Home Page**: Hero banner, quick highlights (Custom Orders, Handmade Wearables, Home Décor), and a searchable latest collection grid.
- **Product Catalog**: Browse handmade crochet items loaded in real time from Firestore with instant name search and INR (`₹`) pricing.
- **Shopping Cart & Checkout**: Floating cart modal persisted in `localStorage`, requiring sign-in to submit orders with shipping name, Instagram handle, and delivery address.
- **Customer Account Sidebar**: View account info, saved address from the most recent order, and personal order history with live status tracking.
- **Customer Reviews**: Read customer reviews and submit new rated reviews (3–5 stars) directly to Firestore.
- **About & Contact**: Brand story page and direct Instagram DM integration ([`@thekrochet_`](https://ig.me/m/thekrochet_)) with pre-filled clipboard message templates for custom orders and collaborations.
- **Light / Dark Mode**: Theme switcher persisted in `localStorage` (dark mode by default).

### Admin Dashboard
Protected by an authentication route guard (`authGuard`) and accessible via `/login` → `/admin`:
- **Manage Products** (`/admin/products`): Add, edit, and delete products with name, price, description, and image URL(s).
- **Manage Orders** (`/admin/orders`): Review customer orders, update fulfillment status (`Order Placed`, `Processing`, `Shipped`, `Delivered`), and delete orders.
- **Manage Reviews** (`/admin/reviews`): Browse and delete customer reviews.

## Tech Stack

- **Frontend**: Angular 21 (standalone components, Signals, Router, Forms)
- **Language**: TypeScript 5.9
- **Backend / BaaS**: Firebase 11 via `@angular/fire` 20 (Auth & Cloud Firestore)
- **Reactive State**: Angular Signals & RxJS 7.8
- **Typography**: Google Fonts (`Playfair Display` & `Poppins`)
- **Testing**: Vitest 4 (`@angular/build:unit-test`)

## Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `HomeComponent` | Landing page and searchable latest collection |
| `/products` | `ProductsComponent` | Full product catalog with search |
| `/reviews` | `ReviewsComponent` | Customer reviews and review submission form |
| `/about` | `AboutComponent` | Brand story and values |
| `/contact` | `ContactComponent` | Instagram DM, custom orders, and collaborations |
| `/login` | `LoginComponent` | Admin sign-in page |
| `/admin/products` | `AdminProductsComponent` | Product CRUD (protected by `authGuard`) |
| `/admin/orders` | `AdminOrdersComponent` | Order tracking & management (protected by `authGuard`) |
| `/admin/reviews` | `AdminReviewsComponent` | Review moderation (protected by `authGuard`) |

## Project Structure

```text
src/
├── app/
│   ├── components/
│   │   ├── auth-modal/      # Customer sign-in / sign-up modal
│   │   ├── cart-modal/      # Floating cart and shipping checkout modal
│   │   ├── footer/          # Site footer
│   │   ├── navbar/          # Top navigation bar and theme toggle
│   │   └── sidebar/         # Logged-in customer profile & order history drawer
│   ├── core/
│   │   └── guards/
│   │       └── auth-guard.ts
│   ├── models/
│   │   └── index.ts         # Product, Review, and Order interfaces
│   ├── pages/
│   │   ├── about/
│   │   ├── admin/
│   │   │   ├── admin-orders/
│   │   │   ├── admin-products/
│   │   │   └── admin-reviews/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── login/
│   │   ├── orders/
│   │   ├── products/
│   │   └── reviews/
│   ├── services/
│   │   ├── auth.ts          # Firebase Authentication wrapper
│   │   ├── cart.ts          # Signal-based cart persisted in localStorage
│   │   ├── data.ts          # Cloud Firestore CRUD operations
│   │   ├── theme.ts         # Dark/light theme state
│   │   └── ui.ts            # Sidebar and modal visibility state
│   ├── app.config.ts
│   ├── app.firebase.ts      # Firebase project configuration
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.css
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (`packageManager` is set to `npm@11.10.0`)
- A Firebase project with **Authentication** (Email/Password) and **Cloud Firestore** enabled

### Installation

```bash
git clone https://github.com/varun-react-7/thekrochet.git
cd thekrochet
npm install
```

### Firebase Configuration

To connect your own Firebase project, update `src/app/app.firebase.ts` with your credentials:

```ts
export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

#### Firestore Collections

| Collection | Fields |
| --- | --- |
| `products` | `name`, `price`, `image` (URL string, array, or comma-separated URLs), `images?`, `description?`, `createdAt` |
| `reviews` | `name`, `rating`, `text`, `createdAt` |
| `orders` | `customerName`, `instagram`, `address`, `items`, `total`, `status`, `userId`, `createdAt` |

### Running Locally

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app automatically reloads when source files change.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the development server (`ng serve`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run watch` | Builds continuously in development mode |
| `npm test` | Runs unit tests with Vitest (`ng test`) |
| `npm run ng` | Runs Angular CLI commands |

## Security Note

Admin routes are gated client-side by `authGuard` checking whether a user is signed in with Firebase Auth. When deploying to production, configure **Firestore Security Rules** to restrict product edits, review deletion, and cross-user order access to authorized admin accounts.

## Contact

- Instagram: [@thekrochet_](https://ig.me/m/thekrochet_)
- Repository: [varun-react-7/thekrochet](https://github.com/varun-react-7/thekrochet)
