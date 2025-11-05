import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext.ts';
import Card from '../common/Card.tsx';
import Button from '../common/Button.tsx';
import InputField from '../common/InputField.tsx';
import { ArrowUpRight, ArrowDownLeft, Wallet, Banknote, University, Gem } from 'lucide-react';
import type { Transaction } from '../../types.ts';

const COIN_TO_INR = 100;
const MIN_WITHDRAWAL_COINS = 1200;

const mockTransactions: Transaction[] = [
    { id: '1', type: 'credit', amount: 250, description: 'Signup Bonus', timestamp: new Date().toISOString() },
    { id: '2', type: 'credit', amount: 75, description: 'Task: Watch Video', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: '3', type: 'debit', amount: 500, description: 'Spin Wheel', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: '4', type: 'credit', amount: 30, description: 'Spin Wheel Win', timestamp: new Date(Date.now() - 7200000).toISOString() },
];

const WalletScreen: React.FC = () => {
  const context = useContext(AppContext);
  const { user, setUser } = context!;
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [upiId, setUpiId] = useState(user?.upiId || '');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    const coinAmount = parseInt(amount);
    if (!user || !upiId || !coinAmount) return;
    if (coinAmount < MIN_WITHDRAWAL_COINS) {
        setMessage(`Minimum withdrawal is ${MIN_WITHDRAWAL_COINS} coins.`);
        return;
    }
    if (user.coins < coinAmount) {
        setMessage("Insufficient coins.");
        return;
    }
    setIsLoading(true);
    // Simulate API call and state update
    setTimeout(() => {
        setUser(prev => prev ? { ...prev, coins: prev.coins - coinAmount } : null);
        setMessage('Withdrawal request submitted successfully!');
        setIsLoading(false);
        setAmount('');
        setTimeout(() => setShowWithdrawModal(false), 2000);
    }, 1500);
  };
  
  const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => (
    <div className="flex justify-between items-center py-3 border-b border-slate-200 last:border-b-0">
        <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                {transaction.type === 'credit' ? <ArrowUpRight className="h-5 w-5 text-green-600"/> : <ArrowDownLeft className="h-5 w-5 text-red-600"/>}
            </div>
            <div>
                <p className="font-semibold text-slate-800">{transaction.description}</p>
                <p className="text-xs text-slate-500">{new Date(transaction.timestamp).toLocaleString()}</p>
            </div>
        </div>
        <p className={`font-bold ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
            {transaction.type === 'credit' ? '+' : '-'} {transaction.amount.toLocaleString()}
        </p>
    </div>
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">My Wallet</h1>
        <p className="text-slate-600">Manage your coins and earnings.</p>
      </header>
      
      <Card className="text-center">
        <p className="text-slate-600 text-sm">Current Balance</p>
        <div className="flex items-center justify-center space-x-2 mt-2">
            <Gem className="h-8 w-8 text-cyan-500" />
            <p className="text-4xl font-extrabold text-slate-900">{(user?.coins || 0).toLocaleString()}</p>
        </div>
        <p className="text-slate-500 mt-1">= ₹{((user?.coins || 0) / COIN_TO_INR).toFixed(2)}</p>
        <Button onClick={() => setShowWithdrawModal(true)} className="mt-6">
            <Banknote className="mr-2 h-5 w-5"/> Withdraw
        </Button>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold mb-2 text-slate-900">Transaction History</h2>
        <div>
            {mockTransactions.map(t => <TransactionItem key={t.id} transaction={t} />)}
        </div>
      </Card>
      
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm">
            <h2 className="text-xl font-bold mb-4 text-center text-slate-900">Withdraw Coins</h2>
            <form onSubmit={handleWithdraw} className="space-y-4">
              <p className="text-sm text-slate-500 text-center">100 Coins = ₹1 | Min. {MIN_WITHDRAWAL_COINS} Coins</p>
              <InputField label="UPI ID" type="text" placeholder="yourname@upi" Icon={University} value={upiId} onChange={e => setUpiId(e.target.value)} required />
              <InputField label="Amount (in Coins)" type="number" placeholder="e.g., 1200" Icon={Gem} value={amount} onChange={e => setAmount(e.target.value)} required />
              {message && <p className="text-sm text-center text-green-600">{message}</p>}
              <div className="flex gap-2">
                <Button type="button" onClick={() => setShowWithdrawModal(false)} className="!bg-slate-200 !text-slate-800 !from-slate-200 !to-slate-300">Cancel</Button>
                <Button type="submit" isLoading={isLoading}>Submit</Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default WalletScreen;