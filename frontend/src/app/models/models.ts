export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  status: string;
  categoryId?: number;
  categoryName?: string;
}

export interface Category {
  id?: number;
  name: string;
  description: string;
  productCount?: number;
}

export interface Customer {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  orderCount?: number;
}

export interface OrderItem {
  id?: number;
  quantity: number;
  unitPrice: number;
  productId?: number;
  productName?: string;
}

export interface Order {
  id?: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  customerId?: number;
  customerName?: string;
  items: OrderItem[];
}

export interface Stats {
  totalProducts: number;
  totalOrders: number;
  revenue: number;
  lowStockCount: number;
}
