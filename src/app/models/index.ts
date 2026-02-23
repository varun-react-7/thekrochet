export interface Product {
  id?: string;
  name: string;
  price: number;
  image: any; // Can be string, array, or comma-separated string
  images?: string[];
  description?: string;
  createdAt?: any;
}

export interface Review {
  id?: string;
  name: string;
  rating: number;
  text: string;
  createdAt?: any;
}

export interface Order {
  id?: string;
  customerName: string;
  instagram: string;
  address: string;
  items: any[];
  total: number;
  status: string;
  userId: string;
  createdAt?: any;
}
