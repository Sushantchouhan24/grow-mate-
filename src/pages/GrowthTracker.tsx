import React, { useState } from 'react';
import { 
  TrendingUp, 
  Plus, 
  Calendar, 
  Camera, 
  Ruler, 
  Layers, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2,
  Image as ImageIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { GrowthStage, GrowthRecord } from '../types';
import { GrowthStageBadge } from '../components/common/HealthBadge';
import { Modal } from '../components/common/Modal';

export const GrowthTracker: React.FC = () => {
  const { plants, growthRecords, addGrowthRecord } = useGarden();
  const { success } = useToast();

  const [selectedPlantId, setSelectedPlantId] = useState<string>(plants[0]?.id || '');
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // Form states
  const [plantHeight, setPlantHeight] = useState<number>(35);
  const [growthStage, setGrowthStage] = useState<GrowthStage>('Vegetative');
  const [notes, setNotes] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Filter records for the currently selected plant
  const currentPlant = plants.find(p => p.id === selectedPlantId) || plants[0];
  const plantRecords = growthRecords
    .filter(r => r.plant_id === currentPlant?.id)
    .sort((a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime());

  // Prepare chart data
  const chartData = plantRecords.map(r => ({
    date: new Date(r.recorded_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    height: r.plant_height,
    stage: r.growth_stage,
  }));

  // Earliest record vs Latest record for photo comparison (Prompt Section 11 requirement)
  const earliestRecord = plantRecords[0];
  const latestRecord = plantRecords[plantRecords.length - 1];

  const handleOpenLog = () => {
    setPlantHeight(latestRecord ? latestRecord.plant_height + 5 : 20);
    setGrowthStage(currentPlant?.growth_stage || 'Vegetative');
    setNotes('');
    setImageUrl(currentPlant?.image_url || '');
    setIsLogModalOpen(true);
  };

  const handleSaveGrowth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPlant) return;

    addGrowthRecord({
      plant_id: currentPlant.id,
      plant_name: currentPlant.plant_name,
      plant_height: Number(plantHeight),
      growth_stage: growthStage,
      notes,
      image_url: imageUrl || currentPlant.image_url,
      recorded_at: new Date().toISOString().split('T')[0],
    });

    setIsLogModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Visual Growth Journal</span>
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">Plant Growth Tracker</h1>
          <p className="text-sage/80 text-xs sm:text-sm">
            Monitor weekly plant height, record transitions across growth stages, and view visual transformation.
          </p>
        </div>

        <button
          onClick={handleOpenLog}
          className="bg-leaf hover:bg-leaf-light text-white px-5 py-3 rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Log Growth Entry</span>
        </button>
      </div>

      {/* Plant Selector Bar */}
      <div className="bg-white p-4 rounded-2xl border border-sage/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-bark">Select Plant:</span>
          <select
            value={selectedPlantId}
            onChange={(e) => setSelectedPlantId(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs font-bold bg-cream/30 text-forest"
          >
            {plants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.plant_name} ({p.category})
              </option>
            ))}
          </select>
        </div>

        {currentPlant && (
          <div className="flex items-center gap-3 text-xs text-bark-muted">
            <span>Current Stage: <strong className="text-forest">{currentPlant.growth_stage}</strong></span>
            <span>•</span>
            <span>Planted: <strong className="text-forest">{currentPlant.planting_date}</strong></span>
          </div>
        )}
      </div>

      {/* Growth Chart Section */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-sage/40">
          <div>
            <h2 className="font-serif text-xl font-bold text-forest">Height Progression Chart</h2>
            <p className="text-xs text-bark-muted mt-0.5">Tracking vertical growth in centimeters over time</p>
          </div>
          <span className="text-xs font-bold text-leaf-dark bg-leaf/15 px-3 py-1 rounded-full">
            {plantRecords.length} Data Points
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F1E5" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#52665b' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#52665b' }} tickLine={false} unit="cm" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#174C35',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '12px',
                  border: 'none',
                }}
              />
              <Line
                type="monotone"
                dataKey="height"
                name="Height (cm)"
                stroke="#5B9B59"
                strokeWidth={3}
                dot={{ r: 5, fill: '#174C35', stroke: '#5B9B59', strokeWidth: 2 }}
                activeDot={{ r: 7, fill: '#5B9B59' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Photo Comparison (Earliest vs Latest Transformation) */}
      {earliestRecord && latestRecord && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-sage/40">
            <div>
              <h2 className="font-serif text-xl font-bold text-forest">Photo Transformation Comparison</h2>
              <p className="text-xs text-bark-muted mt-0.5">Comparing initial planting stage against current development</p>
            </div>
            <span className="text-xs font-bold text-forest bg-sage px-3 py-1 rounded-full">
              Growth: +{(latestRecord.plant_height - earliestRecord.plant_height).toFixed(1)} cm
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Initial Photo */}
            <div className="p-4 rounded-2xl bg-[#FAF9F3] border border-sage/60 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-forest">Earliest Logged Stage</span>
                <span className="text-bark-muted">{earliestRecord.recorded_at}</span>
              </div>
              <div className="h-64 rounded-xl overflow-hidden bg-sage border border-sage/80">
                <img
                  src={earliestRecord.image_url || currentPlant?.image_url}
                  alt="Earliest stage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <GrowthStageBadge stage={earliestRecord.growth_stage} />
                <span className="font-bold text-forest">{earliestRecord.plant_height} cm</span>
              </div>
            </div>

            {/* Latest Photo */}
            <div className="p-4 rounded-2xl bg-[#FAF9F3] border border-leaf/40 space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-leaf-dark">Current Stage</span>
                <span className="text-bark-muted">{latestRecord.recorded_at}</span>
              </div>
              <div className="h-64 rounded-xl overflow-hidden bg-sage border border-leaf/40">
                <img
                  src={latestRecord.image_url || currentPlant?.image_url}
                  alt="Latest stage"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex justify-between items-center text-xs">
                <GrowthStageBadge stage={latestRecord.growth_stage} />
                <span className="font-bold text-leaf-dark">{latestRecord.plant_height} cm</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Previous Growth Records Log */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-4">
        <h2 className="font-serif text-xl font-bold text-forest">Growth History Log</h2>

        {plantRecords.length > 0 ? (
          <div className="space-y-3">
            {plantRecords.slice().reverse().map((record) => (
              <div
                key={record.id}
                className="p-4 rounded-2xl bg-[#FAF9F3] border border-sage/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-leaf/15 text-leaf-dark flex items-center justify-center font-bold text-sm shrink-0">
                    {record.plant_height} <span className="text-[10px]">cm</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <GrowthStageBadge stage={record.growth_stage} />
                      <span className="text-xs text-bark-muted">• {record.recorded_at}</span>
                    </div>
                    {record.notes && (
                      <p className="text-xs text-bark mt-1.5 leading-relaxed">{record.notes}</p>
                    )}
                  </div>
                </div>

                {record.image_url && (
                  <img
                    src={record.image_url}
                    alt="Growth snapshot"
                    className="w-16 h-16 rounded-xl object-cover border border-sage shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-bark-muted py-6 text-center">No growth records yet for this plant.</p>
        )}
      </div>

      {/* Add Growth Modal */}
      <Modal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        title="Log Growth Measurement"
        subtitle={`Recording progress for ${currentPlant?.plant_name}`}
        maxWidth="md"
      >
        <form onSubmit={handleSaveGrowth} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Plant Height (cm) *
              </label>
              <input
                type="number"
                step="0.5"
                required
                value={plantHeight}
                onChange={(e) => setPlantHeight(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Current Growth Stage
              </label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value as GrowthStage)}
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
          </div>

          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Photograph URL (Optional)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Observations & Changes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Noticed first flower buds appearing, stem has thickened by 3mm..."
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-sage/40">
            <button
              type="button"
              onClick={() => setIsLogModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-bark hover:bg-sage/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-forest hover:bg-forest-light transition-all shadow-md"
            >
              Save Growth Entry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
