import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext.ts';
import Card from '../common/Card.tsx';
import { Gem, Banknote, Users, Gift, Briefcase } from 'lucide-react';

const DashboardScreen: React.FC = () => {
  const context = useContext(AppContext);
  const { user } = context!;

  const StatCard: React.FC<{ Icon: React.ElementType; title: string; value: string | number; color: string }> = ({ Icon, title, value, color }) => (
    <Card className="flex items-center space-x-4">
      <div className={`p-3 rounded-full bg-slate-100`}>
        <Icon className={`${color} h-6 w-6`} />
      </div>
      <div>
        <p className="text-sm text-slate-600">{title}</p>
        <p className="text-xl font-bold text-slate-900">{value}</p>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Here's your earning summary.</p>
      </header>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard Icon={Gem} title="Total Coins" value={(user?.coins || 0).toLocaleString()} color="text-cyan-500" />
        <StatCard Icon={Banknote} title="Total Earnings (₹)" value={((user?.totalEarned || 0) / 100).toFixed(2)} color="text-green-500" />
        <StatCard Icon={Users} title="Referral Count" value={0} color="text-purple-500" />
        <Card className="flex items-center space-x-4 col-span-1 sm:col-span-2">
            <div className="p-3 rounded-full bg-slate-100">
                <Gift className="text-yellow-500 h-6 w-6" />
            </div>
            <div>
                <p className="text-sm text-slate-600">Your Referral Code</p>
                <p className="text-xl font-bold text-slate-900 tracking-widest">{user?.referCode}</p>
            </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
            <button onClick={() => context?.setCurrentScreen('tasks')} className="bg-slate-100 p-4 rounded-lg text-center hover:bg-slate-200 transition-colors">
                <Briefcase className="mx-auto h-8 w-8 text-blue-500 mb-2"/>
                <span className="font-semibold text-slate-800">Tasks</span>
            </button>
            <button onClick={() => context?.setCurrentScreen('spin')} className="bg-slate-100 p-4 rounded-lg text-center hover:bg-slate-200 transition-colors">
                <Gem className="mx-auto h-8 w-8 text-pink-500 mb-2"/>
                <span className="font-semibold text-slate-800">Spin & Win</span>
            </button>
        </div>
      </Card>
    </div>
  );
};

export default DashboardScreen;