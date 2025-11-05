import React, { useState, useEffect, useContext } from 'react';
import Card from '../common/Card.tsx';
import Button from '../common/Button.tsx';
import { AppContext } from '../../context/AppContext.ts';
import { fetchTasks } from '../../services/geminiService.ts';
import type { Task } from '../../types.ts';
import { Video, ShoppingBag, ListChecks, Gem, Film } from 'lucide-react';

const TaskCard: React.FC<{ task: Task; onComplete: (reward: number) => void }> = ({ task, onComplete }) => {
  const [isCompleted, setIsCompleted] = useState(false);

  const getIcon = (type: Task['taskType']) => {
    switch(type) {
      case 'video': return <Video className="h-6 w-6 text-red-500" />;
      case 'offer': return <ShoppingBag className="h-6 w-6 text-blue-500" />;
      default: return <ListChecks className="h-6 w-6 text-purple-500" />;
    }
  };

  const handleComplete = () => {
    onComplete(task.rewardCoins);
    setIsCompleted(true);
  };

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
            {getIcon(task.taskType)}
        </div>
        <p className="text-slate-600 text-sm mb-4">{task.description}</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1 text-yellow-500 font-bold">
            <Gem size={16}/>
            <span>{task.rewardCoins}</span>
        </div>
        <Button onClick={handleComplete} disabled={isCompleted} className="!w-auto !py-2 !px-4 !text-sm">
          {isCompleted ? 'Completed' : 'Go'}
        </Button>
      </div>
    </Card>
  );
};

const WatchAdCard: React.FC<{ onComplete: (reward: number) => void }> = ({ onComplete }) => {
    const [isWatching, setIsWatching] = useState(false);
    const [reward, setReward] = useState<number | null>(null);
  
    const handleWatch = () => {
      setIsWatching(true);
      setReward(null);
      setTimeout(() => {
        const randomReward = Math.floor(Math.random() * (50 - 5 + 1)) + 5;
        onComplete(randomReward);
        setReward(randomReward);
        setIsWatching(false);
      }, 2000); // Simulate watching an ad
    };
  
    return (
      <Card className="col-span-1 md:col-span-2">
        <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0 md:mr-4 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-1">
                    <Film className="h-6 w-6 text-indigo-500 mr-2" />
                    <h3 className="text-lg font-bold text-slate-900">Watch & Earn</h3>
                </div>
                <p className="text-slate-600 text-sm">Watch a short ad to earn a random reward between 5 and 50 coins.</p>
            </div>
            <div className="flex-shrink-0 w-full md:w-auto">
                <Button onClick={handleWatch} isLoading={isWatching} className="!w-full md:!w-auto !py-2 !px-6">
                    Watch Ad
                </Button>
            </div>
        </div>
        {reward && <p className="text-center text-green-600 mt-3 font-semibold">You earned {reward} coins!</p>}
      </Card>
    );
};


const TaskScreen: React.FC = () => {
  const context = useContext(AppContext);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      setIsLoading(true);
      const fetchedTasks = await fetchTasks();
      setTasks(fetchedTasks.filter(t => t.status === 'active'));
      setIsLoading(false);
    };
    loadTasks();
  }, []);

  const handleTaskCompletion = (reward: number) => {
    context?.setUser(prev => prev ? { ...prev, coins: prev.coins + reward, totalEarned: prev.totalEarned + reward } : null);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Available Tasks</h1>
        <p className="text-slate-600">Complete tasks to earn coins.</p>
      </header>
      {isLoading ? (
        <div className="text-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-slate-500">Loading Tasks...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <WatchAdCard onComplete={handleTaskCompletion} />
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onComplete={handleTaskCompletion} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskScreen;