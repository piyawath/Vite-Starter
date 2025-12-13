import { useState, useRef } from "react";
import { Save, Upload, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PaymentSettings } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface AdminSettingsProps {
  paymentSettings: PaymentSettings;
  onUpdateSettings: (settings: PaymentSettings) => void;
  onUpdatePin: (pin: string) => void;
}

export function AdminSettings({ paymentSettings, onUpdateSettings, onUpdatePin }: AdminSettingsProps) {
  const [settings, setSettings] = useState<PaymentSettings>(paymentSettings);
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [qrPreview, setQrPreview] = useState<string | undefined>(paymentSettings.qrImageUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setQrPreview(dataUrl);
        setSettings({ ...settings, qrImageUrl: dataUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveSettings = () => {
    onUpdateSettings(settings);
    toast({
      title: "Settings Saved",
      description: "Payment settings have been updated successfully.",
    });
  };

  const handleSavePin = () => {
    if (newPin.length < 4) {
      toast({
        title: "Invalid PIN",
        description: "PIN must be at least 4 digits.",
        variant: "destructive",
      });
      return;
    }
    if (newPin !== confirmPin) {
      toast({
        title: "PIN Mismatch",
        description: "PINs do not match. Please try again.",
        variant: "destructive",
      });
      return;
    }
    onUpdatePin(newPin);
    setNewPin("");
    setConfirmPin("");
    toast({
      title: "PIN Updated",
      description: "Admin PIN has been changed successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-foreground mb-4">Payment Settings</h3>
        <Card className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bankName">Bank Name</Label>
            <Input
              id="bankName"
              value={settings.bankName}
              onChange={(e) => setSettings({ ...settings, bankName: e.target.value })}
              placeholder="e.g., Siam Commercial Bank"
              data-testid="input-bank-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="accountNo">Account Number</Label>
            <Input
              id="accountNo"
              value={settings.accountNo}
              onChange={(e) => setSettings({ ...settings, accountNo: e.target.value })}
              placeholder="e.g., 123-456-7890"
              data-testid="input-account-no"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="qrData">QR Data / PromptPay ID</Label>
            <Input
              id="qrData"
              value={settings.qrData}
              onChange={(e) => setSettings({ ...settings, qrData: e.target.value })}
              placeholder="e.g., PromptPay-0123456789"
              data-testid="input-qr-data"
            />
          </div>

          <div className="space-y-2">
            <Label>QR Code Image</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleQrUpload}
            />
            <div className="flex gap-3">
              {qrPreview ? (
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-white border">
                  <img src={qrPreview} alt="QR Preview" className="w-full h-full object-contain" />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">No QR</span>
                </div>
              )}
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => fileInputRef.current?.click()}
                data-testid="button-upload-qr"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload QR
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="contactName">Contact Name</Label>
              <Input
                id="contactName"
                value={settings.adminContactName || ""}
                onChange={(e) => setSettings({ ...settings, adminContactName: e.target.value })}
                placeholder="e.g., Juristic Office"
                data-testid="input-contact-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input
                id="contactPhone"
                value={settings.adminContactPhone || ""}
                onChange={(e) => setSettings({ ...settings, adminContactPhone: e.target.value })}
                placeholder="e.g., 02-123-4567"
                data-testid="input-contact-phone"
              />
            </div>
          </div>

          <Button
            className="w-full h-12 rounded-xl font-semibold"
            onClick={handleSaveSettings}
            data-testid="button-save-settings"
          >
            <Save className="h-5 w-5 mr-2" />
            Save Settings
          </Button>
        </Card>
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-4">Change Admin PIN</h3>
        <Card className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPin">New PIN</Label>
            <Input
              id="newPin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter new PIN (4-6 digits)"
              data-testid="input-new-pin"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPin">Confirm PIN</Label>
            <Input
              id="confirmPin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
              placeholder="Confirm new PIN"
              data-testid="input-confirm-pin"
            />
          </div>

          <Button
            variant="outline"
            className="w-full h-12 rounded-xl font-semibold"
            onClick={handleSavePin}
            disabled={!newPin || !confirmPin}
            data-testid="button-save-pin"
          >
            <Key className="h-5 w-5 mr-2" />
            Update PIN
          </Button>
        </Card>
      </div>
    </div>
  );
}
