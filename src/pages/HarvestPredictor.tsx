import React, { useState } from 'react';
import { 
  TimerReset, 
  Calendar, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  HelpCircle, 
  Plus, 
  Check, 
  Scissors,
  Save
} from 'lucide-react';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { CATALOG_PLANTS } from '../data/plantCatalog';
import { GrowthStage, HarvestRecord } from '../types';

export const HarvestPredictor: React.FC = () => {
  const { plants, harvestRecords, addHarvestRecord } = useGarden();
  const { success } = useToast();

  const [selectedPlantName, setSelectedPlantName] = useState(plants[0]?.plant_name || 'Cherry Tomato');
  const [plantingDate, setPlantingDate] = useState(plants[0]?.planting_date || new Date().toISOString().split('T')[0]);
  const [currentStage, setCurrentStage] = useState<GrowthStage>('Flowering');
  const [growingConditions, setGrowingConditions] = useState('Balcony Container (Full Sun 6h)');
  const [notes, setNotes] = useState('');

  // Find duration data
  const matchedCatalog = CATALOG_PLANTS.find(
    c => c.name.toLowerCase().includes(selectedPlantName.toLowerCase()) ||
         selectedPlantName.toLowerCase().includes(c.name.toLowerCase())
  );

  const baseDays = matchedCatalog ? matchedCatalog.estimatedGrowingDays : 65;

  // Calculate predicted date
  const plantTime = new Date(plantingDate).getTime();
  const calculatedHarvestDate = new Date(plantTime + baseDays * 86400000);
  const daysRemaining = Math.ceil((calculatedHarvestDate.getTime() - Date.now()) / 86400000);

  // Calculate percentage of maturity
  const daysElapsed = Math.max(0, Math.ceil((Date.now() - plantTime) / 86400000));
  const progressPercent = Math.min(100, Math.max(5, Math.round((daysElapsed / baseDays) * 100)));

  const handleSaveToJournal = () => {
    const existingPlant = plants.find(p => p.plant_name === selectedPlantName) || plants[0];
    const newRecord = addHarvestRecord({
      plant_id: existingPlant ? existingPlant.id : 'plt_gen_' + Date.now(),
      plant_name: selectedPlantName,
      estimated_date: calculatedHarvestDate.toISOString().split('T')[0],
      signs_of_maturity: matchedCatalog?.harvestSigns || [
        'Vibrant, deep coloration characteristic of variety',
        'Slightly tender texture when pressed gently',
        'Snaps cleanly from stem without damaging vine'
      ],
      harvesting_instructions: 'Harvest in the early morning using clean pruning shears. Store in a cool, ventilated area.',
      notes: notes || `Estimated ${baseDays} days under ${growingConditions}. Current stage: ${currentStage}.`,
    });

    success('Harvest Prediction Saved!', `Estimated harvest on ${calculatedHarvestDate.toLocaleDateString()}.`);
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
          <TimerReset className="w-3.5 h-3.5" />
          <span>Crop Duration Intelligence</span>
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-tight">Harvest Date Predictor</h1>
        <p className="text-sage/80 text-xs sm:text-sm max-w-2xl">
          Estimate precise ripening dates, track maturity progression, and learn the exact visual and tactile cues of readiness.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Inputs */}
        <div className="lg:col-span-5">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-5">
            <h2 className="font-serif text-lg font-bold text-forest pb-3 border-b border-sage/40">
              Crop & Planting Parameters
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                  Plant Variety
                </label>
                <div className="flex gap-2">
                  <select
                    value={selectedPlantName}
                    onChange={(e) => setSelectedPlantName(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs font-bold bg-cream/30 text-forest"
                  >
                    {plants.map((p) => (
                      <option key={p.id} value={p.plant_name}>
                        {p.plant_name}
                      </option>
                    ))}
                    {CATALOG_PLANTS.filter(c => !plants.some(p => p.plant_name.toLowerCase().includes(c.name.toLowerCase()))).map(c => (
                      <option key={c.id} value={c.name}>
                        {c.name} (Catalog)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                  Initial Planting / Sowing Date
                </label>
                <input
                  type="date"
                  value={plantingDate}
                  onChange={(e) => setPlantingDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                  Current Growth Stage
                </label>
                <select
                  value={currentStage}
                  onChange={(e) => setCurrentStage(e.target.value as GrowthStage)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                >
                  <option value="Seedling">Seedling (Young Sprouts)</option>
                  <option value="Vegetative">Vegetative (Rapid Leaf Growth)</option>
                  <option value="Flowering">Flowering (Blossoms Open)</option>
                  <option value="Fruiting">Fruiting (Green Fruits Forming)</option>
                  <option value="Harvesting">Harvesting (Ripening / Mature)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                  Growing Conditions & Microclimate
                </label>
                <select
                  value={growingConditions}
                  onChange={(e) => setGrowingConditions(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                >
                  <option value="Balcony Container (Full Sun 6h)">Balcony Container (Full Sun 6h)</option>
                  <option value="Terrace Raised Bed (Full Sun 8h)">Terrace Raised Bed (Full Sun 8h)</option>
                  <option value="Indoor Windowsill (Filtered 4h)">Indoor Windowsill (Filtered 4h)</option>
                  <option value="Backyard Ground Soil (Warm Climate)">Backyard Ground Soil (Warm Climate)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                  Additional Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Notice sweet smell emerging from cluster..."
                  className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                />
              </div>

              <button
                type="button"
                onClick={handleSaveToJournal}
                className="w-full bg-forest hover:bg-forest-light text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4 text-leaf-light" />
                <span>Save Prediction to Garden Records</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Prediction Results & Maturity Signs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Calculation Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-sage/40 gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-leaf">Maturity Forecast</span>
                <h2 className="font-serif text-2xl font-bold text-forest mt-0.5">{selectedPlantName}</h2>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-right">
                <p className="text-[10px] font-bold uppercase text-amber-800">Days Remaining</p>
                <p className="font-serif text-2xl font-bold text-amber-900 mt-0.5">
                  {daysRemaining > 0 ? `~${daysRemaining} Days` : 'Ready to Harvest! 🎉'}
                </p>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-bark">
                <span>Crop Maturity Progress</span>
                <span className="text-leaf-dark">{progressPercent}% complete</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-sage overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-forest to-leaf transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-bark-muted pt-1">
                <span>Planted: {new Date(plantingDate).toLocaleDateString()}</span>
                <span>Est. Harvest: <strong>{calculatedHarvestDate.toLocaleDateString()}</strong></span>
              </div>
            </div>

            {/* Maturity Signs Checklist */}
            <div className="space-y-3 pt-2">
              <h3 className="font-serif text-base font-bold text-forest flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-leaf" />
                <span>Key Signs of Ripeness & Maturity</span>
              </h3>
              <div className="space-y-2">
                {(matchedCatalog?.harvestSigns || [
                  'Color turns deep and radiant without green shoulders',
                  'Flesh gives slightly to light pressure with sweet aroma',
                  'Separates effortlessly from the vine with gentle twist'
                ]).map((sign, i) => (
                  <div key={i} className="p-3 rounded-xl bg-sage/30 border border-sage/60 flex items-start gap-2.5 text-xs text-bark">
                    <Check className="w-4 h-4 text-leaf shrink-0 mt-0.5" />
                    <span>{sign}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Harvesting Guidelines */}
            <div className="p-4 rounded-2xl bg-[#FAF9F3] border border-sage/60 space-y-2">
              <h4 className="text-xs font-bold uppercase text-forest tracking-wider flex items-center gap-2">
                <Scissors className="w-4 h-4 text-leaf" />
                <span>Best Harvesting Techniques</span>
              </h4>
              <p className="text-xs text-bark-muted leading-relaxed">
                Always harvest in the early morning when foliage is turgid and aromatic oils are concentrated. Use clean shears rather than pulling to protect parent plant stems.
              </p>
            </div>

            {/* Scientific Caveat (Section 13 requirement) */}
            <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Weather Notice:</strong> Actual ripening dates depend on temperature fluctuations, cloud cover, and specific cultivar varieties. Use this prediction as a guide and verify with the maturity checklist.
              </span>
            </div>
          </div>

          {/* Harvest Records History */}
          <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-forest">Saved Harvest Milestones</h3>
            {harvestRecords.length > 0 ? (
              <div className="space-y-2.5">
                {harvestRecords.map((hr) => (
                  <div
                    key={hr.id}
                    className="p-3.5 rounded-xl bg-[#FAF9F3] border border-sage/60 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-forest">{hr.plant_name}</p>
                      <p className="text-bark-muted text-[11px] mt-0.5">{hr.notes || 'Recorded in GrowMate'}</p>
                    </div>
                    <span className="font-bold text-leaf-dark px-3 py-1 rounded-full bg-sage whitespace-nowrap">
                      {new Date(hr.estimated_date).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-bark-muted py-4 text-center">No saved harvest milestones yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
