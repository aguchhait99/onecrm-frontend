import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchTasks, createTask, updateTaskById, completeTask } from '../store/slices/tasksSlice';
import type { Task } from '../types';
import { Modal } from '../components/Modal';
import { Badge } from '../components/Badge';
import { Plus, Calendar, User, CheckCircle2, Circle } from 'lucide-react';

const priorityColors: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
  low: 'default',
  medium: 'warning',
  high: 'danger',
};

const statusColors: Record<string, 'default' | 'warning' | 'success'> = {
  'todo': 'default',
  'in-progress': 'warning',
  'done': 'success',
};

export const Tasks: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: tasks } = useAppSelector((state) => state.tasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | Task['status']>('all');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo' as Task['status'],
    priority: 'medium' as Task['priority'],
    dueDate: '',
    assignedTo: 'John Doe',
  });

  useEffect(() => {
    dispatch(fetchTasks(undefined));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(createTask({
        type: 'TASK' as const,
        subject: formData.title,
        description: formData.description,
        dueAt: formData.dueDate,
        priority: formData.priority.toUpperCase() as 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT',
      })).unwrap();
      setIsModalOpen(false);
      setFormData({
        title: '',
        description: '',
        status: 'todo',
        priority: 'medium',
        dueDate: '',
        assignedTo: 'John Doe',
      });
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const toggleTaskStatus = async (task: Task) => {
    const newStatus: Task['status'] = task.status === 'done' ? 'todo' : 'done';
    try {
      if (newStatus === 'done') {
        await dispatch(completeTask({ id: task.id })).unwrap();
      } else {
        // Map UI status to API status: 'todo'/'in-progress' -> 'SCHEDULED', 'done' -> 'COMPLETED'
        await dispatch(updateTaskById({ id: task.id, data: { status: 'SCHEDULED' } })).unwrap();
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter((t: Task) => t.status === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Tasks</h1>
          <p className="text-gray-400">Manage your tasks and to-dos</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['all', 'todo', 'in-progress', 'done'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              filter === status
                ? 'bg-primary-500 text-white'
                : 'glass-card hover:bg-white/10'
            }`}
          >
            {status === 'all' ? 'All' : status.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.map((task: Task) => (
          <div key={task.id} className="glass-card-hover p-5 animate-slide-up">
            <div className="flex items-start gap-3 mb-3">
              <button
                onClick={() => toggleTaskStatus(task)}
                className="mt-1 flex-shrink-0"
              >
                {task.status === 'done' ? (
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-500 hover:text-primary-400" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <h3 className={`font-semibold mb-1 ${task.status === 'done' ? 'line-through text-gray-500' : ''}`}>
                  {task.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2">{task.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Badge variant={priorityColors[task.priority]} size="sm">
                {task.priority}
              </Badge>
              <Badge variant={statusColors[task.status]} size="sm">
                {task.status}
              </Badge>
            </div>

            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{task.assignedTo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              rows={3}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as Task['priority'] })}
                className="input-field"
              >
                <option  value="low">Low</option>
                <option  value="medium">Medium</option>
                <option  value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="input-field"
                required
              />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              Create Task
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
