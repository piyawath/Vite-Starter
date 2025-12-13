import { z } from "zod";

// Payment Status Enum
export enum PaymentStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

// App View Enum
export enum AppView {
  Home = 'HOME',
  User = 'USER',
  Admin = 'ADMIN',
}

// Payment Record Schema
export const paymentRecordSchema = z.object({
  id: z.string(),
  houseNumber: z.string(),
  qrRef: z.string(),
  slipUrl: z.string(),
  status: z.nativeEnum(PaymentStatus),
  timestamp: z.number(),
});

export const insertPaymentSchema = paymentRecordSchema.omit({ id: true });

export type PaymentRecord = z.infer<typeof paymentRecordSchema>;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;

// Admin User Schema
export const adminUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['Super Admin', 'Admin']),
  joinedAt: z.number(),
});

export const insertAdminSchema = adminUserSchema.omit({ id: true, joinedAt: true });

export type AdminUser = z.infer<typeof adminUserSchema>;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;

// Payment Settings Schema
export const paymentSettingsSchema = z.object({
  qrData: z.string(),
  qrImageUrl: z.string().optional(),
  bankName: z.string(),
  accountNo: z.string(),
  adminContactName: z.string().optional(),
  adminContactPhone: z.string().optional(),
});

export type PaymentSettings = z.infer<typeof paymentSettingsSchema>;

// App Settings Schema (includes PIN)
export const appSettingsSchema = z.object({
  adminPin: z.string().min(4).max(6),
  paymentSettings: paymentSettingsSchema,
});

export type AppSettings = z.infer<typeof appSettingsSchema>;

// Houses list (1-100)
export const HOUSES = Array.from({ length: 100 }, (_, i) => `House ${i + 1}`);

// Generate QR Reference
export function generateQrRef(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let ref = 'REF-';
  for (let i = 0; i < 6; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}
