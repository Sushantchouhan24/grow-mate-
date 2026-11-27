import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Sun, 
  Droplets, 
  Layers, 
  ScanLine, 
  TrendingUp, 
  TimerReset, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  Edit3,
  Sparkles,
  Clock
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { HealthBadge, GrowthStageBadge } from '../components/common/HealthBadge';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Modal } from '../components/common/Modal';

export const PlantDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    getPlant, 
    careSchedules, 
    growthRecords, 
    scans, 
    harvestRecords, 
    toggleTask, 
    deletePlant,
    addGrowthRecord
  } = useGarden();
  const { success } = useToast();

  const plant = id ? getPlant(id) : undefined;
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isGrowthModalOpen, setIsGrowthModalOpen] = useState(false);

  // New growth record modal form
  const [growthHeight, setGrowthHeight] = useState<number>(30);
  const [growthNotes, setGrowthNotes] = useState('');
  const [growthStage, setGrowthStage] = useState(plant?.growth_stage || 'Vegetative');

  if (!plant) {
    return (
      <div className="py-20 text-center max-w-md mx-auto space-y-4">
        <h2 className="font-serif text-2xl font-bold text-forest">Plant Not Found</h2>
        <p className="text-xs text-bark-muted">This plant may have been removed or does not exist.</p>
        <Link
          to="/garden"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Garden</span>
        </Link>
      </div>
    );
  }

  // Filter records for this plant
  const plantCareTasks = careSchedules.filter(c => c.plant_id === plant.id);
  const plantGrowth = growthRecords.filter(g => g.plant_id === plant.id);
  const plantScans = scans.filter(s => s.plant_id === plant.id || s.analysis?.plantName.toLowerCase().includes(plant.plant_name.toLowerCase()));
  const plantHarvest = harvestRecords.find(h => h.plant_id === plant.id);

  // Growth Chart data
  const chartData = plantGrowth.length > 0 
    ? plantGrowth.map(r => ({
        date: new Date(r.recorded_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        height: r.plant_height,
        stage: r.growth_stage
      }))
    : [
        { date: plant.planting_date, height: 10 },
        { date: 'Today', height: 25 },
      ];

  const handleSaveGrowth = (e: React.FormEvent) => {
    e.preventDefault();
    addGrowthRecord({
      plant_id: plant.id,
      plant_name: plant.plant_name,
      plant_height: Number(growthHeight),
      growth_stage: growthStage,
      notes: growthNotes,
      recorded_at: new Date().toISOString().split('T')[0],
      image_url: plant.image_url,
    });
    setIsGrowthModalOpen(false);
    setGrowthNotes('');
  };

  const handleDelete = () => {
    deletePlant(plant.id);
    navigate('/garden');
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <Link
          to="/garden"
          className="inline-flex items-center gap-2 text-xs font-bold text-forest hover:text-leaf transition-colors bg-white px-3.5 py-2 rounded-xl border border-sage/80 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Plants</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsGrowthModalOpen(true)}
            className="bg-leaf hover:bg-leaf-light text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Log Growth</span>
          </button>
          <button
            onClick={() => setIsDeleteDialogOpen(true)}
            className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
            title="Delete Plant"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Specimen Overview Banner */}
      <div className="bg-white rounded-3xl border border-sage/80 shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 h-72 md:h-full relative bg-sage">
          <img
            src={plant.image_url || 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80'}
            alt={plant.plant_name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <HealthBadge status={plant.health_status} />
          </div>
          <div className="absolute bottom-4 left-4">
            <GrowthStageBadge stage={plant.growth_stage} />
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-leaf">{plant.category}</span>
              <span className="text-sage-dark">•</span>
              <span className="text-[11px] text-bark-muted">Planted: {plant.planting_date}</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-forest mt-1">{plant.plant_name}</h1>
            {plant.variety && (
              <p className="font-serif italic text-sm text-bark-muted mt-0.5">{plant.variety}</p>
            )}

            {plant.notes && (
              <p className="text-xs text-bark-muted mt-4 p-3.5 rounded-2xl bg-cream border border-sage/60 leading-relaxed whitespace-pre-line">
                {plant.notes}
              </p>
            )}
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-sage/40">
            <div className="p-3 rounded-2xl bg-[#FAF9F3] border border-sage/60">
              <Sun className="w-4 h-4 text-amber-500 mb-1" />
              <p className="text-[10px] font-bold uppercase text-bark-muted">Sunlight</p>
              <p className="text-xs font-bold text-forest mt-0.5">{plant.sunlight_hours} Hours/day</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF9F3] border border-sage/60">
              <Droplets className="w-4 h-4 text-blue-500 mb-1" />
              <p className="text-[10px] font-bold uppercase text-bark-muted">Watering</p>
              <p className="text-xs font-bold text-forest mt-0.5">Every {plant.watering_frequency} Days</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF9F3] border border-sage/60">
              <Layers className="w-4 h-4 text-purple-500 mb-1" />
              <p className="text-[10px] font-bold uppercase text-bark-muted">Container</p>
              <p className="text-xs font-bold text-forest mt-0.5 truncate">{plant.pot_size}</p>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAF9F3] border border-sage/60">
              <TimerReset className="w-4 h-4 text-emerald-500 mb-1" />
              <p className="text-[10px] font-bold uppercase text-bark-muted">Harvest</p>
              <p className="text-xs font-bold text-forest mt-0.5 truncate">
                {plantHarvest?.estimated_date ? new Date(plantHarvest.estimated_date).toLocaleDateString() : 'Tracking'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Care Schedule & Growth Tracking for this plant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Care Tasks */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-sage/40">
            <h2 className="font-serif text-lg font-bold text-forest">Care Tasks for this Plant</h2>
            <Link to="/scheduler" className="text-xs text-leaf font-bold hover:underline">
              Scheduler →
            </Link>
          </div>

          <div className="space-y-2.5">
            {plantCareTasks.length > 0 ? (
              plantCareTasks.map((task) => (
                <div
                  key={task.id}
                  className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60 flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-5 h-5 rounded-md border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                        task.completed ? 'bg-leaf border-leaf text-white' : 'border-sage-dark/60'
                      }`}
                    >
                      {task.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-forest">{task.task_type}</p>
                      <p className="text-[11px] text-bark-muted truncate mt-0.5">{task.task_description}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sage text-forest whitespace-nowrap">
                    Due: {task.due_date}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-bark-muted py-6 text-center">No care tasks scheduled for this plant.</p>
            )}
          </div>
        </div>

        {/* Growth Height Trajectory */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-sage/40">
            <h2 className="font-serif text-lg font-bold text-forest">Height Growth Trajectory</h2>
            <button
              onClick={() => setIsGrowthModalOpen(true)}
              className="text-xs text-leaf font-bold hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Height</span>
            </button>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="plantHeightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5B9B59" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#5B9B59" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F1E5" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#52665b' }} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#52665b' }} tickLine={false} unit="cm" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#174C35',
                    borderRadius: '8px',
                    color: '#ffffff',
                    fontSize: '11px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="height"
                  name="Height (cm)"
                  stroke="#5B9B59"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#plantHeightGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Log Growth Modal */}
      <Modal
        isOpen={isGrowthModalOpen}
        onClose={() => setIsGrowthModalOpen(false)}
        title={`Log Growth for ${plant.plant_name}`}
        subtitle="Record height in cm and update stage"
        maxWidth="sm"
      >
        <form onSubmit={handleSaveGrowth} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Current Plant Height (cm) *
            </label>
            <input
              type="number"
              step="0.5"
              required
              value={growthHeight}
              onChange={(e) => setGrowthHeight(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Growth Stage
            </label>
            <select
              value={growthStage}
              onChange={(e) => setGrowthStage(e.target.value as any)}
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            >
              <option value="Seedling">Seedling</option>
              <option value="Vegetative">Vegetative</option>
              <option value="Flowering">Flowering</option>
              <option value="Fruiting">Fruiting</option>
              <option value="Harvesting">Harvesting</option>
              <option value="Mature">Mature</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Weekly Observation Notes
            </label>
            <textarea
              rows={3}
              value={growthNotes}
              onChange={(e) => setGrowthNotes(e.target.value)}
              placeholder="e.g., Developed 4 new sets of leaves, healthy dark green color..."
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-sage/40">
            <button
              type="button"
              onClick={() => setIsGrowthModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-bark hover:bg-sage/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-forest hover:bg-forest-light transition-all shadow-md"
            >
              Save Measurement
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirmation Dialog Before Delete */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Delete Plant?"
        message={`Are you sure you want to permanently delete "${plant.plant_name}"?`}
        confirmText="Delete"
        isDestructive={true}
      />
    </div>
  );
};
