import React, { useState, useEffect } from 'react';
import Card from '../common/Card.tsx';
import type { WithdrawalRequest, Task } from '../../types.ts';
import { fetchWithdrawalRequests, fetchTasks } from '../../services/geminiService.ts';
import Button from '../common/Button.tsx';
import InputField from '../common/InputField.tsx';
import { Edit, Trash2, PlusCircle, ToggleLeft, ToggleRight } from 'lucide-react';

const AdminScreen: React.FC = () => {
  const [requests, setRequests] = useState<WithdrawalRequest[]>([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState(true);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [currentTask, setCurrentTask] = useState<Partial<Task> | null>(null);

  useEffect(() => {
    const loadAdminData = async () => {
      setIsLoadingRequests(true);
      setIsLoadingTasks(true);
      const [fetchedRequests, fetchedTasks] = await Promise.all([
        fetchWithdrawalRequests(),
        fetchTasks()
      ]);
      setRequests(fetchedRequests);
      setTasks(fetchedTasks);
      setIsLoadingRequests(false);
      setIsLoadingTasks(false);
    };
    loadAdminData();
  }, []);

  const handleRequestUpdate = (id: string, newStatus: 'approved' | 'rejected') => {
    setRequests(prevRequests =>
      prevRequests.map(req =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
  };

  const handleOpenTaskModal = (task: Task | null) => {
    setCurrentTask(task || {});
    setShowTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setShowTaskModal(false);
    setCurrentTask(null);
  };

  const handleSaveTask = (taskToSave: Partial<Task>) => {
    if (!taskToSave.title || !taskToSave.description || !taskToSave.rewardCoins || !taskToSave.link || !taskToSave.taskType) {
        alert("Please fill all fields.");
        return;
    }
    if (taskToSave.id) {
        setTasks(tasks.map(t => t.id === taskToSave.id ? { ...t, ...taskToSave } as Task : t));
    } else {
        const newTask: Task = {
            id: `task_${Date.now()}`,
            title: taskToSave.title,
            description: taskToSave.description,
            rewardCoins: taskToSave.rewardCoins,
            link: taskToSave.link,
            taskType: taskToSave.taskType,
            status: 'active',
        };
        setTasks([newTask, ...tasks]);
    }
    handleCloseTaskModal();
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
        setTasks(tasks.filter(t => t.id !== taskId));
    }
  };
  
  const handleToggleTaskStatus = (taskId: string, currentStatus: 'active' | 'inactive') => {
    setTasks(tasks.map(t =>
        t.id === taskId
            ? { ...t, status: currentStatus === 'active' ? 'inactive' : 'active' }
            : t
    ));
  };


  const RequestCard: React.FC<{ request: WithdrawalRequest }> = ({ request }) => (
    <Card>
      <div className="flex justify-between items-start">
        <div>
          <p className="font-bold text-slate-900">{request.userName}</p>
          <p className="text-sm text-slate-600 font-bold">{request.upiId}</p>
          <p className="text-xs text-slate-400">ID: {request.id}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-cyan-600">{request.amount.toLocaleString()} Coins</p>
          <p className="text-sm text-slate-500"> (₹{(request.amount/100).toFixed(2)})</p>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-2">Requested: {new Date(request.requestedAt).toLocaleString()}</p>
      
      {request.status === 'pending' ? (
        <div className="flex gap-2 mt-4">
          <Button onClick={() => handleRequestUpdate(request.id, 'approved')} className="!bg-green-500 !from-green-500 !to-green-600 !text-white !py-1 !text-sm !shadow-sm">Approve</Button>
          <Button onClick={() => handleRequestUpdate(request.id, 'rejected')} className="!bg-red-500 !from-red-500 !to-red-600 !text-white !py-1 !text-sm !shadow-sm">Reject</Button>
        </div>
      ) : (
        <div className={`mt-4 text-center font-bold p-2 rounded-lg text-sm ${request.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          Status: {request.status.toUpperCase()}
        </div>
      )}
    </Card>
  );

  const TaskAdminCard: React.FC<{ task: Task }> = ({ task }) => (
    <Card>
        <div className="flex justify-between items-start">
            <div>
                <p className="font-bold text-slate-900">{task.title}</p>
                <p className="text-sm text-slate-600">{task.description}</p>
                <p className="text-xs text-slate-400">Type: {task.taskType}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-yellow-500">{task.rewardCoins} Coins</p>
               <span className={`px-2 py-1 text-xs font-semibold rounded-full mt-1 inline-block ${task.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>
                  {task.status === 'active' ? 'Active' : 'Inactive'}
              </span>
            </div>
        </div>
        <div className="flex gap-2 mt-4">
            <Button onClick={() => handleOpenTaskModal(task)} className="!bg-blue-500 !from-blue-500 !to-blue-600 !text-white !py-1 !text-sm !shadow-sm flex items-center">
                <Edit size={16} className="mr-1"/> Edit
            </Button>
            <Button onClick={() => handleDeleteTask(task.id)} className="!bg-red-500 !from-red-500 !to-red-600 !text-white !py-1 !text-sm !shadow-sm flex items-center">
                <Trash2 size={16} className="mr-1"/> Delete
            </Button>
            <Button onClick={() => handleToggleTaskStatus(task.id, task.status)} className={`${task.status === 'active' ? '!bg-slate-500 !from-slate-500 !to-slate-600' : '!bg-green-500 !from-green-500 !to-green-600'} !text-white !py-1 !text-sm !shadow-sm flex items-center`}>
                {task.status === 'active' ? <><ToggleLeft size={16} className="mr-1"/> Deactivate</> : <><ToggleRight size={16} className="mr-1"/> Activate</>}
            </Button>
        </div>
    </Card>
  );

  const TaskModal: React.FC = () => {
    const [taskData, setTaskData] = useState<Partial<Task>>(currentTask || {});

    useEffect(() => {
        setTaskData(currentTask || {});
    }, [currentTask]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setTaskData(prev => ({ ...prev, [name]: name === 'rewardCoins' ? parseInt(value) || 0 : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSaveTask(taskData);
    };

    if (!showTaskModal) return null;
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-lg">
                <h2 className="text-xl font-bold mb-4 text-center text-slate-900">
                    {currentTask?.id ? 'Edit Task' : 'Add New Task'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label="Title" name="title" value={taskData.title || ''} onChange={handleChange} required />
                    <InputField label="Description" name="description" value={taskData.description || ''} onChange={handleChange} required />
                    <InputField label="Reward Coins" name="rewardCoins" type="number" value={taskData.rewardCoins || ''} onChange={handleChange} required />
                    <InputField label="Link" name="link" value={taskData.link || ''} onChange={handleChange} required />
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-2">Task Type</label>
                        <select name="taskType" value={taskData.taskType || 'other'} onChange={handleChange} className="w-full p-3 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="other">Other</option>
                            <option value="video">Video</option>
                            <option value="offer">Offer</option>
                        </select>
                    </div>
                    <div className="flex gap-2">
                        <Button type="button" onClick={handleCloseTaskModal} className="!bg-slate-200 !text-slate-800 !from-slate-200 !to-slate-300">Cancel</Button>
                        <Button type="submit">Save Task</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Admin Panel</h1>
        <p className="text-slate-600">Manage your application.</p>
      </header>
      
      <section>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-slate-800">Manage Tasks</h2>
            <Button onClick={() => handleOpenTaskModal(null)} className="!w-auto !py-2 !px-4 flex items-center">
                <PlusCircle size={20} className="mr-2"/> Add New Task
            </Button>
        </div>
        {isLoadingTasks ? (
            <div className="text-center py-10"><p>Loading tasks...</p></div>
        ) : (
            <div className="space-y-4">
                {tasks.map(task => <TaskAdminCard key={task.id} task={task} />)}
            </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Withdrawal Requests</h2>
        {isLoadingRequests ? (
          <div className="text-center py-10"><p>Loading requests...</p></div>
        ) : (
          <div className="space-y-4">
            {requests.map(req => <RequestCard key={req.id} request={req} />)}
          </div>
        )}
      </section>
      
      <TaskModal />
    </div>
  );
};

export default AdminScreen;