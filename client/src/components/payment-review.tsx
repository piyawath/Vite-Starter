import { X, CheckCircle, XCircle, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PaymentRecord, PaymentStatus } from "@shared/schema";
import { StatusBadge } from "@/components/status-badge";
import { useState } from "react";

interface PaymentReviewProps {
  payment: PaymentRecord;
  onClose: () => void;
  onUpdateStatus: (id: string, status: PaymentStatus) => void;
}

export function PaymentReview({ payment, onClose, onUpdateStatus }: PaymentReviewProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleApprove = () => {
    onUpdateStatus(payment.id, PaymentStatus.Approved);
  };

  const handleReject = () => {
    onUpdateStatus(payment.id, PaymentStatus.Rejected);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col">
      <header className="sticky top-0 z-40 bg-black/50 backdrop-blur-md pt-safe">
        <div className="flex items-center justify-between h-14 px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-white hover:bg-white/10"
            data-testid="button-close-review"
          >
            <X className="h-5 w-5" />
          </Button>
          <h1 className="font-semibold text-white">{payment.houseNumber}</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsZoomed(!isZoomed)}
            className="text-white hover:bg-white/10"
            data-testid="button-toggle-zoom"
          >
            {isZoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-auto flex items-center justify-center p-4">
        <img
          src={payment.slipUrl}
          alt="Payment slip"
          className={`max-w-full max-h-full object-contain rounded-lg transition-transform duration-300 ${
            isZoomed ? "scale-150" : "scale-100"
          }`}
          data-testid="img-payment-slip"
        />
      </div>

      <div className="bg-card/95 backdrop-blur-xl rounded-t-3xl pb-safe">
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">{payment.houseNumber}</p>
              <p className="text-sm text-muted-foreground font-mono">{payment.qrRef}</p>
            </div>
            <StatusBadge status={payment.status} />
          </div>

          <Card className="p-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Submitted</span>
              <span className="text-foreground">{formatDate(payment.timestamp)}</span>
            </div>
          </Card>

          {payment.status === PaymentStatus.Pending && (
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl font-semibold text-destructive border-destructive/30 hover:bg-destructive/10"
                onClick={handleReject}
                data-testid="button-reject-payment"
              >
                <XCircle className="h-5 w-5 mr-2" />
                Reject
              </Button>
              <Button
                className="flex-1 h-12 rounded-xl font-semibold bg-success hover:bg-success/90"
                onClick={handleApprove}
                data-testid="button-approve-payment"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Approve
              </Button>
            </div>
          )}

          {payment.status !== PaymentStatus.Pending && (
            <Button
              variant="outline"
              className="w-full h-12 rounded-xl font-semibold"
              onClick={onClose}
              data-testid="button-close-review-bottom"
            >
              Close
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
