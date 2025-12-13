import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPaymentSchema, insertAdminSchema, paymentSettingsSchema, PaymentStatus } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get all payments
  app.get("/api/payments", async (req, res) => {
    try {
      const payments = await storage.getPayments();
      res.json(payments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch payments" });
    }
  });

  // Get single payment
  app.get("/api/payments/:id", async (req, res) => {
    try {
      const payment = await storage.getPayment(req.params.id);
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch payment" });
    }
  });

  // Create payment
  app.post("/api/payments", async (req, res) => {
    try {
      const parsed = insertPaymentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid payment data", details: parsed.error.errors });
      }
      const payment = await storage.createPayment(parsed.data);
      res.status(201).json(payment);
    } catch (error) {
      res.status(500).json({ error: "Failed to create payment" });
    }
  });

  // Update payment status
  app.patch("/api/payments/:id/status", async (req, res) => {
    try {
      const statusSchema = z.object({ status: z.nativeEnum(PaymentStatus) });
      const parsed = statusSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid status" });
      }
      const payment = await storage.updatePaymentStatus(req.params.id, parsed.data.status);
      if (!payment) {
        return res.status(404).json({ error: "Payment not found" });
      }
      res.json(payment);
    } catch (error) {
      res.status(500).json({ error: "Failed to update payment status" });
    }
  });

  // Get all admins
  app.get("/api/admins", async (req, res) => {
    try {
      const admins = await storage.getAdmins();
      res.json(admins);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch admins" });
    }
  });

  // Create admin
  app.post("/api/admins", async (req, res) => {
    try {
      const parsed = insertAdminSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid admin data", details: parsed.error.errors });
      }
      const admin = await storage.createAdmin(parsed.data);
      res.status(201).json(admin);
    } catch (error) {
      res.status(500).json({ error: "Failed to create admin" });
    }
  });

  // Get settings
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  // Verify admin PIN
  app.post("/api/auth/verify-pin", async (req, res) => {
    try {
      const pinSchema = z.object({ pin: z.string() });
      const parsed = pinSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid PIN format" });
      }
      const settings = await storage.getSettings();
      const valid = settings.adminPin === parsed.data.pin;
      res.json({ valid });
    } catch (error) {
      res.status(500).json({ error: "Failed to verify PIN" });
    }
  });

  // Update settings
  app.patch("/api/settings", async (req, res) => {
    try {
      const settingsSchema = z.object({
        adminPin: z.string().min(4).max(6).optional(),
        paymentSettings: paymentSettingsSchema.optional(),
      });
      const parsed = settingsSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid settings data", details: parsed.error.errors });
      }
      await storage.updateSettings(parsed.data);
      const updated = await storage.getSettings();
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update settings" });
    }
  });

  return httpServer;
}
