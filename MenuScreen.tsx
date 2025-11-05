import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext.ts';
import Button from '../common/Button.tsx';
import Card from '../common/Card.tsx';
import { LogOut, User as UserIcon, Mail, Copy, Share2, Gem, Banknote } from 'lucide-react';

// --- Inlined Modal Component for confirmation dialogs ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: React.ReactNode;
  confirmText?: string;
  confirmButtonClass?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onConfirm, title, children, confirmText = 'Confirm', confirmButtonClass = '' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[100] p-4 animate-fade-in">
      <Card className="w-full max-w-sm transform transition-all animate-slide-up">
        <h2 className="text-xl font-bold mb-4 text-center text-slate-900">{title}</h2>
        <div className="text-center text-slate-600 mb-6">
          {children}
        </div>
        <div className="flex gap-4">
          <Button type="button" onClick={onClose} className="!bg-slate-200 !text-slate-800 !from-slate-200 !to-slate-300">Cancel</Button>
          <Button type="button" onClick={onConfirm} className={confirmButtonClass || '!bg-red-500 !from-red-500 !to-red-600'}>
            {confirmText}
          </Button>
        </div>
      </Card>
    </div>
  );
};


const MenuScreen: React.FC = () => {
  const context = useContext(AppContext);
  const [copyStatus, setCopyStatus] = useState('Copy Link');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  if (!context) {
    return null;
  }

  const { user, logout } = context;
  const referLink = `https://rkearnking.page.link/invite?code=${user?.referCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referLink).then(() => {
      setCopyStatus('Copied!');
      setTimeout(() => setCopyStatus('Copy Link'), 2000);
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join RkEarnKing!',
        text: `I'm earning rewards on RkEarnKing. Join me using my code: ${user?.referCode}`,
        url: referLink,
      }).catch(console.error);
    } else {
        context.showToast('Share feature not available on this device.');
        handleCopy();
    }
  };


  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    logout();
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Menu</h1>
        <p className="text-slate-600">Profile & Settings</p>
      </header>

      <Card>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-slate-100 rounded-full">
            <UserIcon className="h-8 w-8 text-slate-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">👋 Welcome, {user?.name}</h2>
            <p className="text-slate-600 flex items-center space-x-2">
              <Mail size={14} />
              <span>{user?.email}</span>
            </p>
          </div>
        </div>
      </Card>
      
      <Card>
        <h3 className="text-lg font-semibold mb-4 text-slate-800">Refer & Earn</h3>
        <div className="space-y-3">
            <div>
                <label className="text-sm font-medium text-slate-500">Your Refer Code</label>
                <p className="text-lg font-bold text-slate-900 tracking-widest bg-slate-100 p-3 rounded-lg text-center">{user?.referCode}</p>
            </div>
            <div>
                <label className="text-sm font-medium text-slate-500">Your Refer Link</label>
                <p className="text-sm text-blue-600 truncate bg-slate-100 p-3 rounded-lg">{referLink}</p>
            </div>
        </div>
        <div className="flex gap-2 mt-4">
            <Button onClick={handleCopy} className="!bg-slate-200 !text-slate-800 !from-slate-200 !to-slate-300 flex items-center justify-center">
                <Copy size={16} className="mr-2"/> {copyStatus}
            </Button>
            <Button onClick={handleShare} className="flex items-center justify-center">
                <Share2 size={16} className="mr-2"/> Share
            </Button>
        </div>
      </Card>

      <Card>
          <h3 className="text-lg font-semibold mb-4 text-slate-800">Account Summary</h3>
          <div className="space-y-4">
              <div className="flex items-center justify-between">
                  <div className="flex items-center text-slate-600">
                      <Gem size={20} className="mr-3 text-cyan-500" />
                      <span>Total Coins</span>
                  </div>
                  <span className="font-bold text-lg text-slate-900">{(user?.coins || 0).toLocaleString()}</span>
              </div>
               <div className="flex items-center justify-between">
                  <div className="flex items-center text-slate-600">
                      <Banknote size={20} className="mr-3 text-green-500" />
                      <span>Total Earned (₹)</span>
                  </div>
                  <span className="font-bold text-lg text-slate-900">{((user?.totalEarned || 0) / 100).toFixed(2)}</span>
              </div>
          </div>
      </Card>

      <div className="pt-4">
        <Button onClick={() => setIsLogoutModalOpen(true)} className="!bg-red-500 hover:!bg-red-600 !from-red-500 !to-red-600">
          <LogOut className="mr-2 h-5 w-5" />
          🚪 Logout
        </Button>
      </div>

      <Modal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
        title="Logout Confirmation"
        confirmText="Yes, Logout"
      >
        <p>Are you sure you want to log out?</p>
      </Modal>
    </div>
  );
};

export default MenuScreen;