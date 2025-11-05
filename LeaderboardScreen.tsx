import React, { useState, useEffect } from 'react';
import Card from '../common/Card.tsx';
import { fetchLeaderboard } from '../../services/geminiService.ts';
import type { LeaderboardUser } from '../../types.ts';
import { Trophy } from 'lucide-react';

const LeaderboardScreen: React.FC = () => {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      setIsLoading(true);
      const fetchedUsers = await fetchLeaderboard();
      setUsers(fetchedUsers);
      setIsLoading(false);
    };
    loadLeaderboard();
  }, []);

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-yellow-600';
    return 'text-slate-500';
  };

  const UserRow: React.FC<{ user: LeaderboardUser }> = ({ user }) => (
    <div className="flex items-center p-4 space-x-4">
      <div className={`text-xl font-bold w-8 text-center ${getRankColor(user.rank)}`}>
        {user.rank}
      </div>
      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full border-2 border-slate-200" />
      <div className="flex-1">
        <p className="font-semibold text-slate-900">{user.name}</p>
        <p className="text-sm text-green-600 font-medium">{user.totalEarned.toLocaleString()} earned</p>
      </div>
      {user.rank <= 3 && <Trophy className={`h-6 w-6 ${getRankColor(user.rank)}`} />}
    </div>
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Leaderboard</h1>
        <p className="text-slate-600">Top 10 earners of the week.</p>
      </header>
      {isLoading ? (
        <div className="text-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-slate-500">Loading Leaderboard...</p>
        </div>
      ) : (
        <Card className="p-0">
          <div className="divide-y divide-slate-200">
            {users.map((user) => (
              <UserRow key={user.rank} user={user} />
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default LeaderboardScreen;