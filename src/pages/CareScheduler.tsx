import React, { useState } from 'react';
import { 
  CalendarCheck, 
  Plus, 
  CheckCircle2, 
  Calendar, 
  Droplets, 
  Sparkles, 
  Scissors, 
  Trash2, 
  Edit3, 
  Clock, 
  AlertCircle,
  Filter
} from 'lucide-react';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { CareTaskType, CareSchedule } from '../types';
import { Modal } from '../components/common/Modal';

export const CareScheduler: React.FC = () => {
  const { 
    careSchedules, 
    plants, 
    toggleTask, 
    addCareSchedule, 
    updateCareSchedule, 
    deleteCareSchedule 
  } = useGarden();
  const { success } = useToast();

  const [activeFilter, setActiveFilter] = useState<'all' | 'today' | 'upcoming' | 'completed'>('all');
  const [selectedTaskType, setSelectedTaskType] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<CareSchedule | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    plant_id: plants[0]?.id || '',
    task_type: 'Watering' as CareTaskType,
    task_description: '',
    due_date: todayStr,
  });

  const taskTypes: (CareTaskType | 'All')[] = [
    'All',
    'Watering',
    'Fertilizing',
    'Pruning',
    'Repotting',
    'Pest Control',
    'General Maintenance'
  ];

  const filteredTasks = careSchedules.filter((task) => {
    // Filter by timing
    let matchesTiming = true;
    if (activeFilter === 'today') matchesTiming = task.due_date === todayStr && !task.completed;
    if (activeFilter === 'upcoming') matchesTiming = task.due_date > todayStr && !task.completed;
    if (activeFilter === 'completed') matchesTiming = task.completed;

    // Filter by type
    const matchesType = selectedTaskType === 'All' || task.task_type === selectedTaskType;

    return matchesTiming && matchesType;
  });

  const handleOpenAdd = () => {
    setTaskToEdit(null);
    setFormData({
      plant_id: plants[0]?.id || '',
      task_type: 'Watering',
      task_description: 'Check soil moisture and water thoroughly around root zone.',
      due_date: todayStr,
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (task: CareSchedule) => {
    setTaskToEdit(task);
    setFormData({
      plant_id: task.plant_id,
      task_type: task.task_type,
      task_description: task.task_description,
      due_date: task.due_date,
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const plant = plants.find(p => p.id === formData.plant_id);
    const plantName = plant ? plant.plant_name : 'Home Plant';

    if (taskToEdit) {
      updateCareSchedule(taskToEdit.id, {
        plant_id: formData.plant_id,
        plant_name: plantName,
        task_type: formData.task_type,
        task_description: formData.task_description,
        due_date: formData.due_date,
      });
      success('Task Updated', `Task for ${plantName} rescheduled.`);
    } else {
      addCareSchedule({
        plant_id: formData.plant_id,
        plant_name: plantName,
        task_type: formData.task_type,
        task_description: formData.task_description,
        due_date: formData.due_date,
        completed: false,
      });
      success('Task Created', `New ${formData.task_type} scheduled for ${plantName}.`);
    }
    setIsAddModalOpen(false);
  };

  const getTaskIcon = (type: CareTaskType) => {
    switch (type) {
      case 'Watering': return <Droplets className="w-4 h-4 text-blue-500" />;
      case 'Fertilizing': return <Sparkles className="w-4 h-4 text-emerald-500" />;
      case 'Pruning': return <Scissors className="w-4 h-4 text-amber-500" />;
      default: return <CalendarCheck className="w-4 h-4 text-forest" />;
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Interactive Care Engine</span>
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">Smart Care Scheduler</h1>
          <p className="text-sage/80 text-xs sm:text-sm">
            Keep your plants thriving with automated watering, organic feeding, and pruning checklists.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-leaf hover:bg-leaf-light text-white px-5 py-3 rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>New Care Task</span>
        </button>
      </div>

      {/* Tabs & Type Filter */}
      <div className="space-y-3">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 sm:p-4 rounded-2xl border border-sage/80 shadow-sm">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { id: 'all', label: 'All Tasks' },
              { id: 'today', label: "Today's Tasks" },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'completed', label: 'Completed' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'bg-forest text-white shadow-sm'
                    : 'text-bark hover:bg-sage/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Task Type Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            {taskTypes.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTaskType(t)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap border ${
                  selectedTaskType === t
                    ? 'bg-leaf text-white border-leaf shadow-sm'
                    : 'bg-cream/60 border-sage text-bark-muted hover:bg-sage/40'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-3xl border border-sage/80 shadow-sm p-6 space-y-4">
        {filteredTasks.length > 0 ? (
          <div className="space-y-3">
            {filteredTasks.map((task) => {
              const isToday = task.due_date === todayStr;
              const isPast = task.due_date < todayStr && !task.completed;

              return (
                <div
                  key={task.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    task.completed
                      ? 'bg-sage/20 border-sage/40 opacity-70'
                      : isPast
                      ? 'bg-red-50/60 border-red-200'
                      : isToday
                      ? 'bg-[#FAF9F3] border-leaf/40 shadow-sm'
                      : 'bg-white border-sage/60'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-6 h-6 rounded-lg border-2 mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                        task.completed
                          ? 'bg-leaf border-leaf text-white'
                          : 'border-sage-dark/60 hover:border-leaf bg-white'
                      }`}
                      title={task.completed ? 'Mark Incomplete' : 'Mark Completed'}
                    >
                      {task.completed && <CheckCircle2 className="w-4 h-4" />}
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {getTaskIcon(task.task_type)}
                        <h3 className={`text-sm font-bold text-forest ${task.completed ? 'line-through text-bark-muted' : ''}`}>
                          {task.task_type} • {task.plant_name}
                        </h3>
                      </div>
                      <p className="text-xs text-bark-muted mt-1 leading-relaxed">
                        {task.task_description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-sage/30">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${
                        task.completed
                          ? 'bg-leaf/20 text-leaf-dark'
                          : isPast
                          ? 'bg-red-100 text-red-700'
                          : isToday
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-sage text-forest'
                      }`}
                    >
                      {task.completed ? 'Completed' : isPast ? 'Overdue' : isToday ? 'Due Today' : `Due: ${task.due_date}`}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(task)}
                        className="p-1.5 rounded-lg text-bark-muted hover:text-forest hover:bg-sage/40 transition-colors"
                        title="Edit Task"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCareSchedule(task.id)}
                        className="p-1.5 rounded-lg text-bark-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete Task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center text-bark-muted space-y-3">
            <CalendarCheck className="w-12 h-12 text-leaf mx-auto opacity-50" />
            <h3 className="font-serif text-lg font-bold text-forest">No tasks match this filter</h3>
            <p className="text-xs max-w-sm mx-auto">
              Schedule custom watering or fertilizing reminders for your plants above.
            </p>
            <button
              onClick={handleOpenAdd}
              className="bg-forest text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-forest-light transition-all inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-leaf-light" />
              <span>Create Task</span>
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Task Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={taskToEdit ? 'Reschedule Care Task' : 'Schedule Care Task'}
        subtitle="Set plant task type and target due date"
        maxWidth="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Select Plant
            </label>
            <select
              required
              value={formData.plant_id}
              onChange={(e) => setFormData({ ...formData, plant_id: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
            >
              {plants.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.plant_name} ({p.category})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Task Type
              </label>
              <select
                value={formData.task_type}
                onChange={(e) => setFormData({ ...formData, task_type: e.target.value as CareTaskType })}
                className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              >
                <option value="Watering">Watering</option>
                <option value="Fertilizing">Fertilizing</option>
                <option value="Pruning">Pruning</option>
                <option value="Repotting">Repotting</option>
                <option value="Pest Control">Pest Control</option>
                <option value="General Maintenance">General Maintenance</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Due Date
              </label>
              <input
                type="date"
                required
                value={formData.due_date}
                onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Task Instructions
            </label>
            <textarea
              rows={3}
              required
              value={formData.task_description}
              onChange={(e) => setFormData({ ...formData, task_description: e.target.value })}
              placeholder="e.g., Deep watering at root base, prune yellow lower leaves..."
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-sage/40">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-bark hover:bg-sage/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-forest hover:bg-forest-light transition-all shadow-md"
            >
              {taskToEdit ? 'Save Changes' : 'Schedule Task'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
