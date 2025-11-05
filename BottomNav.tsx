import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext.ts';
import type { Screen } from '../../types.ts';
import { LayoutDashboard, Wallet, Gem, Briefcase, Trophy, Shield, User } from 'lucide-react';

interface NavItemProps {
  label: Screen | 'Admin' | 'Menu';
  screen: Screen;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface BottomNavProps {
    isAdmin: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({isAdmin}) => {
  const context = useContext(AppContext);

  if (!context) {
    return null;
  }

  const { currentScreen, setCurrentScreen } = context;

  const NavItem: React.FC<NavItemProps> = ({ label, screen, Icon }) => {
    const isActive = currentScreen === screen;
    const finalLabel = label.charAt(0).toUpperCase() + label.slice(1);
    
    return (
      <button
        onClick={() => setCurrentScreen(screen)}
        className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
      >
        <Icon className={`h-6 w-6 mb-1 ${isActive ? 'stroke-[2.5px]' : ''}`} />
        <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{finalLabel}</span>
      </button>
    );
  };
  
  const navItems: NavItemProps[] = [
    { label: 'dashboard', screen: 'dashboard', Icon: LayoutDashboard },
    { label: 'tasks', screen: 'tasks', Icon: Briefcase },
    { label: 'spin', screen: 'spin', Icon: Gem },
    { label: 'wallet', screen: 'wallet', Icon: Wallet },
    { label: 'leaderboard', screen: 'leaderboard', Icon: Trophy },
    { label: 'Menu', screen: 'menu', Icon: User },
  ];

  if (isAdmin) {
      navItems.push({ label: 'Admin', screen: 'admin', Icon: Shield });
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-slate-200/80 shadow-lg z-50">
      <div className="flex justify-around items-center h-20 max-w-lg mx-auto">
        {navItems.map(item => (
          <NavItem key={item.screen} {...item} />
        ))}
      </div>
    </footer>
  );
};

export default BottomNav;