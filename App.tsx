
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AuthScreen from './components/screens/AuthScreen.tsx';
import DashboardScreen from './components/screens/DashboardScreen.tsx';
import WalletScreen from './components/screens/WalletScreen.tsx';
import SpinScreen from './components/screens/SpinScreen.tsx';
import TaskScreen from './components/screens/TaskScreen.tsx';
import LeaderboardScreen from './components/screens/LeaderboardScreen.tsx';
import AdminScreen from './components/screens/AdminScreen.tsx';
import MenuScreen from './components/screens/MenuScreen.tsx';
import BottomNav from './components/common/BottomNav.tsx';
import { AppContext } from './context/AppContext.ts';
import type { User, Screen } from './types.ts';
import { Gem, CheckCircle, Waves } from 'lucide-react';
import { getCurrentUser, signOut } from './services/authService.ts';

const ADMIN_EMAILS = ['allshorts8368@gmail.com', 'Kumarrohit34914@gmail.com'];

// --- Inlined Toast Component for general success messages ---
interface ToastProps {
  message: string;
  onClose: () => void;
}
const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-3 z-[100] animate-slide-up-fade-in">
      <CheckCircle className="h-5 w-5 text-green-400" />
      <span>{message}</span>
    </div>
  );
};

// --- Inlined Welcome Snackbar for post-login/signup ---
interface WelcomeSnackbarProps {
  userName: string;
  onClose: () => void;
}
const WelcomeSnackbar: React.FC<WelcomeSnackbarProps> = ({ userName, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 4000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-3 z-[100] animate-slide-down-fade-in">
            <Waves className="h-5 w-5 text-yellow-400" />
            <span>Welcome, {userName}!</span>
        </div>
    );
};


const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [welcomeInfo, setWelcomeInfo] = useState<{ show: boolean, name: string }>({ show: false, name: '' });

  useEffect(() => {
    // Simulate loading and auto-login check
    const timer = setTimeout(() => {
      const loggedInUser = getCurrentUser();
      if (loggedInUser) {
        setUser(loggedInUser);
      }
      setIsLoading(false);
    }, 2000); // Splash screen duration

    return () => clearTimeout(timer);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);
  
  const showWelcomeMessage = useCallback((name: string) => {
    setWelcomeInfo({ show: true, name });
  }, []);

  const logout = useCallback(() => {
    signOut();
    setUser(null);
    setCurrentScreen('dashboard');
    showToast("You have been logged out successfully.");
  }, [showToast]);

  const appContextValue = useMemo(() => ({
    user,
    setUser,
    currentScreen,
    setCurrentScreen,
    logout,
    showToast,
    showWelcomeMessage,
  }), [user, currentScreen, logout, showToast, showWelcomeMessage]);

  const isAdmin = useMemo(() => user?.email ? ADMIN_EMAILS.includes(user.email) : false, [user]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white text-slate-900">
        <div className="animate-pulse flex flex-col items-center">
          <Gem size={80} className="text-blue-500 mb-4" />
          <h1 className="text-4xl font-extrabold tracking-tight">RkEarnKing</h1>
          <p className="text-slate-500 mt-2">Spin. Earn. Rule.</p>
        </div>
      </div>
    );
  }

  const renderScreen = () => {
    if (isAdmin && currentScreen === 'admin') {
      return <AdminScreen />;
    }
    switch (currentScreen) {
      case 'dashboard': return <DashboardScreen />;
      case 'wallet': return <WalletScreen />;
      case 'spin': return <SpinScreen />;
      case 'tasks': return <TaskScreen />;
      case 'leaderboard': return <LeaderboardScreen />;
      case 'menu': return <MenuScreen />;
      default: return <DashboardScreen />;
    }
  };

  return (
    <AppContext.Provider value={appContextValue}>
      <div className="bg-white text-slate-900 min-h-screen flex flex-col">
        {!user ? (
          <AuthScreen />
        ) : (
          <>
            <main key={currentScreen} className="flex-grow p-4 pb-24 overflow-y-auto animate-fade-in">
              {renderScreen()}
            </main>
            <BottomNav isAdmin={isAdmin} />
          </>
        )}
        {toastMessage && (
          <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
        )}
        {welcomeInfo.show && (
            <WelcomeSnackbar userName={welcomeInfo.name} onClose={() => setWelcomeInfo({ show: false, name: '' })} />
        )}
      </div>
    </AppContext.Provider>
  );
};

export default App;