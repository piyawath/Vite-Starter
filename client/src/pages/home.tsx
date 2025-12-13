import { Wallet, User, ShieldCheck, ChevronRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface HomePageProps {
  onUserClick: () => void;
  onAdminClick: () => void;
}

export function HomePage({ onUserClick, onAdminClick }: HomePageProps) {
  return (
    <div className="min-h-dvh bg-gradient-to-br from-primary via-primary/90 to-purple-600 dark:from-primary/80 dark:via-primary/70 dark:to-purple-800 flex items-center justify-center p-6">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="bg-card/95 dark:bg-card/90 backdrop-blur-xl w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Wallet className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-foreground" data-testid="text-app-title">
            Smart Pay
          </h1>
          <p className="text-muted-foreground text-sm">
            Select your portal to continue
          </p>
        </div>

        <div className="p-6 pt-0 space-y-4">
          <button
            onClick={onUserClick}
            className="w-full bg-card border border-border p-4 rounded-2xl flex items-center justify-between group transition-all hover-elevate active-elevate-2"
            data-testid="button-resident-portal"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                <User className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-foreground">Resident</h3>
                <p className="text-xs text-muted-foreground">Make a payment</p>
              </div>
            </div>
            <ChevronRight className="text-muted-foreground/50 group-hover:text-primary transition-colors" />
          </button>

          <button
            onClick={onAdminClick}
            className="w-full bg-card border border-border p-4 rounded-2xl flex items-center justify-between group transition-all hover-elevate active-elevate-2"
            data-testid="button-admin-portal"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/50 transition-colors">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-foreground">Admin</h3>
                <p className="text-xs text-muted-foreground">Manage transactions</p>
              </div>
            </div>
            <ChevronRight className="text-muted-foreground/50 group-hover:text-primary transition-colors" />
          </button>
        </div>

        <div className="p-6 text-center">
          <p className="text-[10px] text-muted-foreground/60">
            Version 1.0.0 • Secure Connection
          </p>
        </div>
      </div>
    </div>
  );
}
