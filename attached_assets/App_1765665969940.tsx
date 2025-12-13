import React, { useState } from 'react';
import { User, ShieldCheck, Wallet, ChevronRight } from 'lucide-react';
import { UserFlow } from './components/UserFlow';
import { AdminFlow } from './components/AdminFlow';
import { AdminLogin } from './components/AdminLogin';
import { UserLogin } from './components/UserLogin';
import { AppView, PaymentRecord, PaymentStatus, AdminUser, PaymentSettings } from './types';

// Mock initial data
const MOCK_DATA: PaymentRecord[] = [
  {
    id: '1',
    houseNumber: 'House 1',
    qrRef: 'REF-839210',
    slipUrl: 'https://picsum.photos/300/400',
    status: PaymentStatus.Pending,
    timestamp: Date.now() - 10000000,
  },
  {
    id: '2',
    houseNumber: 'House 3',
    qrRef: 'REF-123456',
    slipUrl: 'https://picsum.photos/301/401',
    status: PaymentStatus.Approved,
    timestamp: Date.now() - 20000000,
  }
];

const MOCK_ADMINS: AdminUser[] = [
  {
    id: '1',
    name: 'System Administrator',
    email: 'admin@smartpay.com',
    role: 'Super Admin',
    joinedAt: Date.now() - 50000000,
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.Home);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  
  // Data State
  const [payments, setPayments] = useState<PaymentRecord[]>(MOCK_DATA);
  const [admins, setAdmins] = useState<AdminUser[]>(MOCK_ADMINS);
  
  // Settings State
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>({
    qrData: 'PromptPay-0123456789',
    qrImageUrl: undefined,
    bankName: 'Siam Commercial Bank (SCB)',
    accountNo: '123-456-7890',
    adminContactName: 'Juristic Office',
    adminContactPhone: '02-123-4567'
  });
  
  // Auth State
  const [adminPin, setAdminPin] = useState('1234'); // Default PIN for Admin
  const [userHouse, setUserHouse] = useState<string>(''); // Authenticated User

  // Handle new payment submission from User
  const handleUserSubmit = (record: PaymentRecord) => {
    setPayments([record, ...payments]);
    // UserFlow component handles the success UI and "Back to Home" action.
  };

  // Handle status update from Admin
  const handleStatusUpdate = (id: string, status: PaymentStatus) => {
    setPayments(payments.map(p => p.id === id ? { ...p, status } : p));
  };

  // Handle adding a new admin
  const handleAddAdmin = (newAdmin: Omit<AdminUser, 'id' | 'joinedAt'>) => {
    const admin: AdminUser = {
      ...newAdmin,
      id: crypto.randomUUID(),
      joinedAt: Date.now(),
    };
    setAdmins([...admins, admin]);
  };

  // --- NAVIGATION HANDLERS ---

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
    setUserHouse(''); // Clear user session on exit
  };

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900 font-sans">
      {currentView === AppView.Home && (
        <div className="min-h-dvh bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-6">
          <div className="bg-white/95 backdrop-blur-xl w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-500">
            <div className="p-8 text-center space-y-2">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Wallet size={32} />
              </div>
              <h1 className="text-2xl font-bold text-slate-800">Smart Pay</h1>
              <p className="text-slate-500 text-sm">Select your portal to continue</p>
            </div>

            <div className="p-6 pt-0 space-y-4">
              <button
                onClick={handleUserClick}
                className="w-full bg-white border border-slate-100 hover:border-indigo-200 p-4 rounded-2xl flex items-center justify-between group transition-all shadow-sm hover:shadow-md active:scale-95"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <User size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-800">Resident</h3>
                    <p className="text-xs text-slate-500">Make a payment</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-indigo-400" />
              </button>

              <button
                onClick={handleAdminClick}
                className="w-full bg-white border border-slate-100 hover:border-indigo-200 p-4 rounded-2xl flex items-center justify-between group transition-all shadow-sm hover:shadow-md active:scale-95"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-800">Admin</h3>
                    <p className="text-xs text-slate-500">Manage transactions</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-indigo-400" />
              </button>
            </div>
            
            <div className="p-6 text-center">
                <p className="text-[10px] text-slate-400">Version 1.0.0 • Secure Connection</p>
            </div>
          </div>
        </div>
      )}
      
      {currentView === AppView.User && (
        <UserFlow 
          onBack={handleBackToHome} 
          onSubmit={handleUserSubmit}
          initialHouse={userHouse}
          paymentSettings={paymentSettings}
        />
      )}
      
      {currentView === AppView.Admin && (
        <AdminFlow 
          onBack={handleBackToHome}
          payments={payments}
          admins={admins}
          onUpdateStatus={handleStatusUpdate}
          onAddAdmin={handleAddAdmin}
          onUpdatePin={setAdminPin}
          paymentSettings={paymentSettings}
          onUpdatePaymentSettings={setPaymentSettings}
        />
      )}

      {showAdminLogin && (
        <AdminLogin 
            onLogin={handleAdminLoginSuccess}
            onCancel={() => setShowAdminLogin(false)}
            correctPin={adminPin}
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