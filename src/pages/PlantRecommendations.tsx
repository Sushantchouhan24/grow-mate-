import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Sun, 
  Clock, 
  Layers, 
  Droplets, 
  Check, 
  Plus, 
  RefreshCw, 
  Leaf, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { apiService } from '../services/api';
import { useGarden } from '../context/GardenContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { 
  LocationType, 
  ExperienceLevel, 
  PlantCategory, 
  PlantRecommendation,
  PlantRecommendationRequest
} from '../types';

export const PlantRecommendations: React.FC = () => {
  const { user } = useAuth();
  const { addPlant } = useGarden();
  const { success, error } = useToast();

  const [location, setLocation] = useState<LocationType>('Balcony');
  const [space, setSpace] = useState('Medium (2-4 containers / 50 sq ft)');
  const [sunlightHours, setSunlightHours] = useState(5);
  const [city, setCity] = useState(user?.city || 'Portland');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(user?.experience_level || 'Beginner');
  const [category, setCategory] = useState<PlantCategory>('Vegetables');

  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<PlantRecommendation[]>([]);
  const [addedPlantIds, setAddedPlantIds] = useState<Set<string>>(new Set());

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);

    try {
      const criteria: PlantRecommendationRequest = {
        location,
        space,
        sunlightHours,
        city,
        experienceLevel,
        category,
      };

      const res = await apiService.getRecommendations(criteria);
      if (res.success && res.recommendations) {
        setRecommendations(res.recommendations);
        success('Recommendations Ready!', `Curated ${res.recommendations.length} plants matching your microclimate.`);
      }
    } catch (err: any) {
      error('Failed to get recommendations', err.message || 'Could not reach recommendation engine.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToGarden = (rec: PlantRecommendation) => {
    addPlant({
      plant_name: rec.name,
      category: rec.category,
      variety: rec.scientificName,
      planting_date: new Date().toISOString().split('T')[0],
      sunlight_hours: sunlightHours,
      watering_frequency: rec.waterRequirements.toLowerCase().includes('daily') ? 1 : 2,
      pot_size: rec.suitablePotSize,
      growth_stage: 'Seedling',
      health_status: 'Healthy',
      image_url: rec.imageUrl,
      notes: `${rec.description}\n\nGrowing instructions:\n${rec.growingInstructions?.join('\n')}`,
    });

    setAddedPlantIds(prev => new Set(prev).add(rec.id));
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-forest text-white shadow-lg space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/20 text-leaf-light text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Microclimate Matching</span>
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold">Personalized Plant Recommendation</h1>
        <p className="text-xs sm:text-sm text-sage/80 max-w-2xl">
          Gemini AI analyzes your balcony, sunlight exposure, and local climate to recommend vegetables, fruits, herbs, or flowers guaranteed to succeed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Inputs */}
        <div className="lg:col-span-4">
          <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-5">
            <h2 className="font-serif text-lg font-bold text-forest pb-3 border-b border-sage/40">
              Your Growing Conditions
            </h2>

            <form onSubmit={handleGenerate} className="space-y-4">
              {/* Location */}
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                  Growing Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value as LocationType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
                >
                  <option value="Balcony">Balcony (Containers & Railings)</option>
                  <option value="Terrace">Terrace / Rooftop Garden</option>
                  <option value="Indoor">Indoor (Windowsill / Grow Light)</option>
                  <option value="Backyard">Backyard (Raised Beds / Ground)</option>
                  <option value="Community Plot">Community Garden Plot</option>
                </select>
              </div>

              {/* Available Space */}
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                  Available Space
                </label>
                <select
                  value={space}
                  onChange={(e) => setSpace(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
                >
                  <option value="Compact (1-2 small pots / windowsill)">Compact (1-2 small pots / windowsill)</option>
                  <option value="Medium (2-4 containers / 50 sq ft)">Medium (2-4 containers / 50 sq ft)</option>
                  <option value="Spacious (5+ large planters / terrace)">Spacious (5+ large planters / terrace)</option>
                  <option value="Large Backyard / Ground Bed">Large Backyard / Ground Bed</option>
                </select>
              </div>

              {/* Sunlight Hours Slider */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-bold text-bark uppercase tracking-wider">
                    Daily Direct Sunlight
                  </label>
                  <span className="text-xs font-bold text-leaf-dark bg-leaf/10 px-2 py-0.5 rounded-full">
                    {sunlightHours} Hours / day
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="1"
                  value={sunlightHours}
                  onChange={(e) => setSunlightHours(Number(e.target.value))}
                  className="w-full accent-forest cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-bark-muted mt-1">
                  <span>2h (Shaded)</span>
                  <span>5-6h (Moderate)</span>
                  <span>10h (Full Sun)</span>
                </div>
              </div>

              {/* City */}
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                  City / Local Climate
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-bark-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Seattle, Austin, London"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                  />
                </div>
              </div>

              {/* Plant Category */}
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                  Preferred Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PlantCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
                >
                  <option value="Vegetables">Vegetables (Tomatoes, Chilies, Spinach)</option>
                  <option value="Herbs">Culinary Herbs (Mint, Basil, Coriander)</option>
                  <option value="Fruits">Container Fruits (Strawberries, Dwarf Citrus)</option>
                  <option value="Flowers">Pollinator Flowers (Marigolds, Petunias)</option>
                </select>
              </div>

              {/* Experience Level */}
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                  Gardening Experience
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
                >
                  <option value="Beginner">Beginner (Low Maintenance)</option>
                  <option value="Intermediate">Intermediate (Moderate Care)</option>
                  <option value="Expert">Expert (Delicate & Exotic)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-forest hover:bg-forest-light text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-leaf-light" />
                    <span>Evaluating Microclimate...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-leaf-light" />
                    <span>Find Suitable Plants</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Recommendations Results */}
        <div className="lg:col-span-8 space-y-6">
          {recommendations.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-forest">
                  Recommended for {location} ({sunlightHours}h Sun)
                </h3>
                <span className="text-xs text-bark-muted">
                  {recommendations.length} varieties match criteria
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendations.map((rec) => {
                  const isAdded = addedPlantIds.has(rec.id);
                  return (
                    <div
                      key={rec.id}
                      className="bg-white rounded-3xl border border-sage/80 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
                    >
                      <div>
                        {/* Image */}
                        <div className="h-44 relative overflow-hidden bg-sage">
                          <img
                            src={rec.imageUrl}
                            alt={rec.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 right-3 flex gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-forest shadow">
                              {rec.difficulty}
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-leaf text-white text-[11px] font-bold shadow">
                              {rec.category}
                            </span>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="p-5 space-y-3">
                          <div>
                            <h4 className="font-serif text-lg font-bold text-forest">{rec.name}</h4>
                            <p className="text-xs font-serif italic text-bark-muted">{rec.scientificName}</p>
                          </div>

                          <p className="text-xs text-bark-muted leading-relaxed">
                            {rec.description}
                          </p>

                          {/* Quick Specs */}
                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-sage/40 text-[11px]">
                            <div className="flex items-center gap-1.5 text-bark">
                              <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                              <span className="truncate">{rec.sunlightRequirements}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-bark">
                              <Droplets className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                              <span className="truncate">{rec.waterRequirements}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-bark">
                              <Layers className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                              <span className="truncate">{rec.suitablePotSize}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-bark">
                              <Clock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span className="truncate">{rec.estimatedGrowingDuration}</span>
                            </div>
                          </div>

                          {/* Why Suitable */}
                          <div className="p-3 rounded-xl bg-sage/30 text-[11px] text-forest">
                            <strong>Why it matches:</strong> {rec.whySuitable}
                          </div>
                        </div>
                      </div>

                      {/* Add Button (Prompt Section 9 requirement) */}
                      <div className="p-5 pt-0">
                        <button
                          type="button"
                          disabled={isAdded}
                          onClick={() => handleAddToGarden(rec)}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                            isAdded
                              ? 'bg-sage text-forest cursor-default'
                              : 'bg-forest hover:bg-forest-light text-white shadow-sm hover:shadow'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4 text-leaf" />
                              <span>Added to My Garden!</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-4 h-4 text-leaf-light" />
                              <span>Add to My Garden</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Initial Prompt State */
            <div className="bg-white rounded-3xl border border-sage/80 shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[460px]">
              <div className="w-16 h-16 rounded-3xl bg-sage/60 text-forest flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-leaf" />
              </div>
              <div className="max-w-md">
                <h3 className="font-serif text-xl font-bold text-forest">Find Your Garden Match</h3>
                <p className="text-xs text-bark-muted mt-2 leading-relaxed">
                  Fill in your growing location, daily sunlight hours, and city on the left. Click "Find Suitable Plants" to generate plants matched for your home environment.
                </p>
                <button
                  onClick={() => handleGenerate()}
                  disabled={isLoading}
                  className="mt-6 bg-forest text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-forest-light transition-all shadow-md inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-leaf-light" />
                  <span>Discover Beginner Favorites</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
