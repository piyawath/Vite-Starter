import { 
  PaymentRecord, 
  InsertPayment, 
  AdminUser, 
  InsertAdmin, 
  PaymentSettings,
  PaymentStatus 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Payments
  getPayments(): Promise<PaymentRecord[]>;
  getPayment(id: string): Promise<PaymentRecord | undefined>;
  createPayment(payment: InsertPayment): Promise<PaymentRecord>;
  updatePaymentStatus(id: string, status: PaymentStatus): Promise<PaymentRecord | undefined>;

  // Admins
  getAdmins(): Promise<AdminUser[]>;
  getAdmin(id: string): Promise<AdminUser | undefined>;
  createAdmin(admin: InsertAdmin): Promise<AdminUser>;

  // Settings
  getSettings(): Promise<{ adminPin: string; paymentSettings: PaymentSettings }>;
  updateSettings(settings: { adminPin?: string; paymentSettings?: PaymentSettings }): Promise<void>;
}

const DEFAULT_SETTINGS: { adminPin: string; paymentSettings: PaymentSettings } = {
  adminPin: "1234",
  paymentSettings: {
    qrData: "PromptPay-0123456789",
    qrImageUrl: undefined,
    bankName: "Siam Commercial Bank (SCB)",
    accountNo: "123-456-7890",
    adminContactName: "Juristic Office",
    adminContactPhone: "02-123-4567",
  },
};

export class MemStorage implements IStorage {
  private payments: Map<string, PaymentRecord>;
  private admins: Map<string, AdminUser>;
  private settings: { adminPin: string; paymentSettings: PaymentSettings };

  constructor() {
    this.payments = new Map();
    this.admins = new Map();
    this.settings = { ...DEFAULT_SETTINGS };

    // Initialize with default admin
    const defaultAdmin: AdminUser = {
      id: randomUUID(),
      name: "System Administrator",
      email: "admin@smartpay.com",
      role: "Super Admin",
      joinedAt: Date.now() - 30 * 24 * 60 * 60 * 1000,
    };
    this.admins.set(defaultAdmin.id, defaultAdmin);

    // Add some sample payments for demo
    const samplePayments: PaymentRecord[] = [
      {
        id: randomUUID(),
        houseNumber: "House 1",
        qrRef: "REF-839210",
        slipUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=400&fit=crop",
        status: PaymentStatus.Pending,
        timestamp: Date.now() - 3600000,
      },
      {
        id: randomUUID(),
        houseNumber: "House 3",
        qrRef: "REF-123456",
        slipUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=300&h=400&fit=crop",
        status: PaymentStatus.Approved,
        timestamp: Date.now() - 86400000,
      },
    ];
    samplePayments.forEach((p) => this.payments.set(p.id, p));
  }

  // Payments
  async getPayments(): Promise<PaymentRecord[]> {
    return Array.from(this.payments.values()).sort((a, b) => b.timestamp - a.timestamp);
  }

  async getPayment(id: string): Promise<PaymentRecord | undefined> {
    return this.payments.get(id);
  }

  async createPayment(payment: InsertPayment): Promise<PaymentRecord> {
    const id = randomUUID();
    const record: PaymentRecord = { ...payment, id };
    this.payments.set(id, record);
    return record;
  }

  async updatePaymentStatus(id: string, status: PaymentStatus): Promise<PaymentRecord | undefined> {
    const payment = this.payments.get(id);
    if (!payment) return undefined;
    const updated = { ...payment, status };
    this.payments.set(id, updated);
    return updated;
  }

  // Admins
  async getAdmins(): Promise<AdminUser[]> {
    return Array.from(this.admins.values()).sort((a, b) => b.joinedAt - a.joinedAt);
  }

  async getAdmin(id: string): Promise<AdminUser | undefined> {
    return this.admins.get(id);
  }

  async createAdmin(admin: InsertAdmin): Promise<AdminUser> {
    const id = randomUUID();
    const record: AdminUser = { ...admin, id, joinedAt: Date.now() };
    this.admins.set(id, record);
    return record;
  }

  // Settings
  async getSettings(): Promise<{ adminPin: string; paymentSettings: PaymentSettings }> {
    return this.settings;
  }

  async updateSettings(updates: { adminPin?: string; paymentSettings?: PaymentSettings }): Promise<void> {
    if (updates.adminPin) {
      this.settings.adminPin = updates.adminPin;
    }
    if (updates.paymentSettings) {
      this.settings.paymentSettings = updates.paymentSettings;
    }
  }
}

export const storage = new MemStorage();
