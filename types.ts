export enum UserRole {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  ADMIN = 'ADMIN'
}

export enum SellerStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum OrderStatus {
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  PAID_ESCROW = 'PAID_ESCROW', // Money held
  APPROVED_TO_SHIP = 'APPROVED_TO_SHIP', // Admin authorizes
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  COMPLETED = 'COMPLETED', // Escrow released
  DISPUTE = 'DISPUTE'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  sellerStatus?: SellerStatus; // Only for sellers
  businessName?: string; // Only for sellers
  ninVerified?: boolean;
}

export interface Car {
  id: string;
  sellerId: string;
  make: string;
  model: string;
  year: number;
  price: number; // Base price set by seller
  description: string;
  images: string[];
  location: string;
  shippingBaseFee: number;
  createdAt: string;
  available: boolean;
}

export interface Order {
  id: string;
  carId: string;
  buyerId: string;
  sellerId: string;
  amountProduct: number; // Base + Markup
  amountShipping: number; // Base + Markup
  totalAmount: number;
  deliveryState: string;
  status: OrderStatus;
  trackingNumber?: string;
  proofOfDelivery?: string; // URL
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  timestamp: string;
}
