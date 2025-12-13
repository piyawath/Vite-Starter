

export enum PaymentStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

export interface PaymentRecord {
  id: string;
  houseNumber: string;
  qrRef: string;
  slipUrl: string;
  status: PaymentStatus;
  timestamp: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Admin';
  joinedAt: number;
}

export interface PaymentSettings {
  qrData: string;
  qrImageUrl?: string; // Optional custom uploaded QR image
  bankName: string;
  accountNo: string;
  adminContactName?: string;
  adminContactPhone?: string;
}

export enum AppView {
  Home = 'HOME',
  User = 'USER',
  Admin = 'ADMIN',
}

// Generates 'House 1' through 'House 100'
export const HOUSES = Array.from({ length: 100 }, (_, i) => `House ${i + 1}`);