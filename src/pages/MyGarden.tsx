import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Flower2, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Edit3, 
  ExternalLink, 
  Calendar, 
  Droplets, 
  Sun, 
  Layers, 
  Sparkles,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { PlantCategory, GrowthStage, Plant } from '../types';
import { HealthBadge, GrowthStageBadge } from '../components/common/HealthBadge';
import { Modal } from '../components/common/Modal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';

export const MyGarden: React.FC = () => {
  const { plants, addPlant, updatePlant, deletePlant } = useGarden();
  const { success } = useToast();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [plantToEdit, setPlantToEdit] = useState<Plant | null>(null);
  const [plantToDelete, setPlantToDelete] = useState<Plant | null>(null);

  // Form states for Add / Edit
  const [formData, setFormData] = useState({
    plant_name: '',
    category: 'Vegetables' as PlantCategory,
    variety: '',
    planting_date: new Date().toISOString().split('T')[0],
    sunlight_hours: 6,
    watering_frequency: 2,
    pot_size: '12 inch Terracotta',
    growth_stage: 'Seedling' as GrowthStage,
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    notes: '',
  });

  const categories = ['All', 'Vegetables', 'Herbs', 'Fruits', 'Flowers'];

  const filteredPlants = plants.filter((plant) => {
    const matchesSearch = plant.plant_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (plant.variety && plant.variety.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || plant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenAddModal = () => {
    setFormData({
      plant_name: '',
      category: 'Vegetables',
      variety: '',
      planting_date: new Date().toISOString().split('T')[0],
      sunlight_hours: 6,
      watering_frequency: 2,
      pot_size: '12 inch Terracotta',
      growth_stage: 'Seedling',
      image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
      notes: '',
    });
    setPlantToEdit(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (plant: Plant, e: React.MouseEvent) => {
    e.stopPropagation();
    setPlantToEdit(plant);
    setFormData({
      plant_name: plant.plant_name,
      category: plant.category,
      variety: plant.variety || '',
      planting_date: plant.planting_date,
      sunlight_hours: plant.sunlight_hours,
      watering_frequency: plant.watering_frequency,
      pot_size: plant.pot_size,
      growth_stage: plant.growth_stage,
      image_url: plant.image_url || '',
      notes: plant.notes || '',
    });
    setIsAddModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.plant_name.trim()) return;

    if (plantToEdit) {
      updatePlant(plantToEdit.id, formData);
      success('Plant Updated', `${formData.plant_name} details updated.`);
    } else {
      addPlant(formData);
    }
    setIsAddModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (plantToDelete) {
      deletePlant(plantToDelete.id);
      success('Plant Removed', `${plantToDelete.plant_name} was removed from your garden.`);
      setPlantToDelete(null);
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
            <Flower2 className="w-3.5 h-3.5" />
            <span>Living Inventory</span>
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight">My Home Garden</h1>
          <p className="text-sage/80 text-xs sm:text-sm">
            Manage your growing plants, monitor growth stages, and view individual care schedules.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-leaf hover:bg-leaf-light text-white px-5 py-3 rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Plant</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-sage/80 shadow-sm">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-bark-muted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search plants by name or variety..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/40 text-bark"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-forest text-white shadow-sm'
                  : 'bg-sage/40 text-bark hover:bg-sage/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Plants Grid */}
      {filteredPlants.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant) => (
            <div
              key={plant.id}
              onClick={() => navigate(`/garden/${plant.id}`)}
              className="group bg-white rounded-3xl border border-sage/80 shadow-sm hover:shadow-md hover:border-leaf/50 transition-all cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Photo & Health badge */}
                <div className="h-48 relative overflow-hidden bg-sage">
                  <img
                    src={plant.image_url || 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80'}
                    alt={plant.plant_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <HealthBadge status={plant.health_status} />
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <GrowthStageBadge stage={plant.growth_stage} />
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest group-hover:text-leaf transition-colors leading-snug">
                      {plant.plant_name}
                    </h3>
                    {plant.variety && (
                      <p className="text-xs font-serif italic text-bark-muted">{plant.variety}</p>
                    )}
                  </div>

                  {/* Attributes */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-bark pt-2 border-t border-sage/40">
                    <div className="flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-amber-500" />
                      <span>{plant.sunlight_hours}h Sunlight</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-blue-500" />
                      <span>Every {plant.watering_frequency} days</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-purple-500" />
                      <span className="truncate">{plant.pot_size}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-leaf" />
                      <span>Planted: {plant.planting_date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-5 pt-0 border-t border-sage/30 flex items-center justify-between mt-3 text-xs">
                <span className="text-leaf font-bold group-hover:underline flex items-center gap-1">
                  <span>View Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => handleOpenEditModal(plant, e)}
                    className="p-2 rounded-lg text-bark-muted hover:text-forest hover:bg-sage/40 transition-colors"
                    title="Edit Plant"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPlantToDelete(plant);
                    }}
                    className="p-2 rounded-lg text-bark-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete Plant"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-sage/80 shadow-sm p-12 text-center flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-sage/60 text-forest flex items-center justify-center">
            <Flower2 className="w-8 h-8 text-leaf" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-forest">No plants match your filter</h3>
            <p className="text-xs text-bark-muted mt-1">Try a different search query or add a new plant.</p>
          </div>
          <button
            onClick={handleOpenAddModal}
            className="bg-forest text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-forest-light transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-leaf-light" />
            <span>Add Plant to Garden</span>
          </button>
        </div>
      )}

      {/* Add / Edit Plant Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={plantToEdit ? 'Edit Plant Details' : 'Add New Plant to Garden'}
        subtitle="Manage variety, container size, and care parameters"
        maxWidth="lg"
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Plant Name *
            </label>
            <input
              type="text"
              required
              value={formData.plant_name}
              onChange={(e) => setFormData({ ...formData, plant_name: e.target.value })}
              placeholder="e.g., Cherry Tomato, Italian Basil"
              className="w-full px-3.5 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as PlantCategory })}
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              >
                <option value="Vegetables">Vegetables</option>
                <option value="Herbs">Herbs</option>
                <option value="Fruits">Fruits</option>
                <option value="Flowers">Flowers</option>
                <option value="Succulents">Succulents</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Variety / Scientific Name
              </label>
              <input
                type="text"
                value={formData.variety}
                onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
                placeholder="e.g., Sweet Million"
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Planting Date
              </label>
              <input
                type="date"
                required
                value={formData.planting_date}
                onChange={(e) => setFormData({ ...formData, planting_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Sunlight (Hours)
              </label>
              <input
                type="number"
                min="1"
                max="12"
                value={formData.sunlight_hours}
                onChange={(e) => setFormData({ ...formData, sunlight_hours: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Watering (Days)
              </label>
              <input
                type="number"
                min="1"
                max="14"
                value={formData.watering_frequency}
                onChange={(e) => setFormData({ ...formData, watering_frequency: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Pot / Container Size
              </label>
              <input
                type="text"
                value={formData.pot_size}
                onChange={(e) => setFormData({ ...formData, pot_size: e.target.value })}
                placeholder="e.g., 10-12 inch Pot"
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
                Current Growth Stage
              </label>
              <select
                value={formData.growth_stage}
                onChange={(e) => setFormData({ ...formData, growth_stage: e.target.value as GrowthStage })}
                className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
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
              Image URL
            </label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              placeholder="https://..."
              className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1">
              Personal Notes & Observations
            </label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add growing notes, fertilizer schedule, or location in garden..."
              className="w-full px-3 py-2 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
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
              {plantToEdit ? 'Save Changes' : 'Add Plant'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Confirmation Dialog Before Delete (Section 15 requirement) */}
      <ConfirmDialog
        isOpen={!!plantToDelete}
        onClose={() => setPlantToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Remove Plant from Garden?"
        message={`Are you sure you want to remove "${plantToDelete?.plant_name}"? All associated care schedules, growth measurements, and harvest estimates for this plant will also be deleted.`}
        confirmText="Yes, Delete Plant"
        isDestructive={true}
      />
    </div>
  );
};
