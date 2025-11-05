
export interface User {
  uid: string;
  name: string;
  email: string;
  phone: string;
  referCode: string;
  referredBy?: string;
  coins: number;
  upiId?: string;
  totalEarned: number; // Starts at 0, signup bonus is just coins
  joinedAt: string; // ISO String
  deviceId: string;
}

export type Screen = 'dashboard' | 'wallet' | 'spin' | 'tasks' | 'leaderboard' | 'admin' | 'menu';

export interface Task {
  id: string;
  title: string;
  description: string;
  rewardCoins: number;
  link: string;
  taskType: 'video' | 'offer' | 'other';
  status: 'active' | 'inactive';
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  timestamp: string;
}

export interface LeaderboardUser {
    rank: number;
    name: string;
    totalEarned: number;
    avatar: string;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  upiId: string;
  amount: number; // in coins
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
}