import { useState } from "react";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { HomePage } from "@/pages/home";
import { UserLogin } from "@/components/user-login";
import { AdminLogin } from "@/components/admin-login";
import { UserFlow } from "@/components/user-flow";
import { AdminFlow } from "@/components/admin-flow";
import { AppView, AppSettings } from "@shared/schema";
import { Loader2 } from "lucide-react";

function LoadingScreen() {
  return (
    <div className="min-h-dvh bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground text-sm">Loading...</p>
      </div>
    </div>
  );
}

function AppContent() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.Home);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [userHouse, setUserHouse] = useState<string>("");

  const { data: settings, isLoading: settingsLoading } = useQuery<AppSettings>({
    queryKey: ['/api/settings'],
  });

  const handleAdminClick = () => {
    setShowAdminLogin(true);
  };

  const handleUserClick = () => {
    setShowUserLogin(true);
  };

  const handleAdminLoginSuccess = () => {
    setShowAdminLogin(false);
    setCurrentView(AppView.Admin);
  };

  const handleUserLoginSuccess = (house: string) => {
    setUserHouse(house);
    setShowUserLogin(false);
    setCurrentView(AppView.User);
  };

  const handleBackToHome = () => {
    setCurrentView(AppView.Home);
    setUserHouse("");
  };

  if (settingsLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-dvh">
      {currentView === AppView.Home && (
        <HomePage onUserClick={handleUserClick} onAdminClick={handleAdminClick} />
      )}

      {currentView === AppView.User && settings && (
        <UserFlow
          onBack={handleBackToHome}
          initialHouse={userHouse}
          paymentSettings={settings.paymentSettings}
        />
      )}

      {currentView === AppView.Admin && (
        <AdminFlow onBack={handleBackToHome} />
      )}

      {showAdminLogin && (
        <AdminLogin
          onLogin={handleAdminLoginSuccess}
          onCancel={() => setShowAdminLogin(false)}
        />
      )}

      {showUserLogin && (
        <UserLogin
          onLogin={handleUserLoginSuccess}
          onCancel={() => setShowUserLogin(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="smartpay-theme">
        <TooltipProvider>
          <AppContent />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
