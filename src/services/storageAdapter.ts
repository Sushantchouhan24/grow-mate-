import { 
  UserProfile, 
  Garden, 
  Plant, 
  PlantScan, 
  CareSchedule, 
  GrowthRecord, 
  HarvestRecord, 
  ChatMessage 
} from '../types';
import { supabase, isSupabaseConfigured } from './supabase';
import { CATALOG_PLANTS } from '../data/plantCatalog';

// Storage keys for local persistence
const STORAGE_KEYS = {
  PROFILE: 'growmate_profile',
  GARDENS: 'growmate_gardens',
  PLANTS: 'growmate_plants',
  SCANS: 'growmate_scans',
  CARE_SCHEDULES: 'growmate_care_schedules',
  GROWTH_RECORDS: 'growmate_growth_records',
  HARVEST_RECORDS: 'growmate_harvest_records',
  CHAT_HISTORY: 'growmate_chat_history',
};

// Default starter profile
const DEFAULT_PROFILE: UserProfile = {
  id: 'usr_default_gardener',
  full_name: 'Elena Rostova',
  email: 'elena.gardener@growmate.app',
  city: 'Portland',
  experience_level: 'Beginner',
  created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
};

// Initial starter garden
const DEFAULT_GARDENS: Garden[] = [
  {
    id: 'gdn_balcony_main',
    user_id: DEFAULT_PROFILE.id,
    garden_name: 'Sunny Balcony Oasis',
    location_type: 'Balcony',
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  }
];

// Initial starter plants
const DEFAULT_PLANTS: Plant[] = [
  {
    id: 'plt_cherry_tomato_01',
    user_id: DEFAULT_PROFILE.id,
    garden_id: 'gdn_balcony_main',
    plant_name: 'Sweet Million Cherry Tomato',
    category: 'Vegetables',
    variety: 'Cherry',
    planting_date: new Date(Date.now() - 40 * 86400000).toISOString().split('T')[0],
    sunlight_hours: 6,
    watering_frequency: 2,
    pot_size: '12 inch Terracotta',
    growth_stage: 'Flowering',
    health_status: 'Healthy',
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    notes: 'Lots of small yellow blossoms emerging. Supporting main stem with bamboo stake.',
    created_at: new Date(Date.now() - 40 * 86400000).toISOString(),
  },
  {
    id: 'plt_spearmint_02',
    user_id: DEFAULT_PROFILE.id,
    garden_id: 'gdn_balcony_main',
    plant_name: 'Fragrant Spearmint',
    category: 'Herbs',
    variety: 'Spearmint',
    planting_date: new Date(Date.now() - 25 * 86400000).toISOString().split('T')[0],
    sunlight_hours: 4,
    watering_frequency: 1,
    pot_size: '8 inch Ceramic Bowl',
    growth_stage: 'Vegetative',
    health_status: 'Healthy',
    image_url: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80',
    notes: 'Harvested fresh leaves for herbal tea twice already. Growing vigorously.',
    created_at: new Date(Date.now() - 25 * 86400000).toISOString(),
  },
  {
    id: 'plt_chili_03',
    user_id: DEFAULT_PROFILE.id,
    garden_id: 'gdn_balcony_main',
    plant_name: 'Thai Bird Eye Chili',
    category: 'Vegetables',
    variety: 'Bird Eye',
    planting_date: new Date(Date.now() - 35 * 86400000).toISOString().split('T')[0],
    sunlight_hours: 6,
    watering_frequency: 3,
    pot_size: '10 inch Pot',
    growth_stage: 'Fruiting',
    health_status: 'Needs Attention',
    image_url: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80',
    notes: 'Several green chilies formed. Noticed slight leaf tip yellowing on lower branches.',
    created_at: new Date(Date.now() - 35 * 86400000).toISOString(),
  }
];

// Initial starter care schedule
const DEFAULT_CARE_SCHEDULES: CareSchedule[] = [
  {
    id: 'task_01',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_cherry_tomato_01',
    plant_name: 'Sweet Million Cherry Tomato',
    task_type: 'Watering',
    task_description: 'Deep morning watering around base soil. Keep foliage dry.',
    due_date: new Date().toISOString().split('T')[0],
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'task_02',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_spearmint_02',
    plant_name: 'Fragrant Spearmint',
    task_type: 'Watering',
    task_description: 'Moisten topsoil; check container moisture level.',
    due_date: new Date().toISOString().split('T')[0],
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'task_03',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_chili_03',
    plant_name: 'Thai Bird Eye Chili',
    task_type: 'Fertilizing',
    task_description: 'Top-dress with 2 tablespoons of vermicompost and liquid potassium banana tea.',
    due_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'task_04',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_cherry_tomato_01',
    plant_name: 'Sweet Million Cherry Tomato',
    task_type: 'Pruning',
    task_description: 'Pinch out excess suckers between branch forks to focus energy on tomatoes.',
    due_date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    completed: false,
    created_at: new Date().toISOString(),
  }
];

// Initial starter growth records
const DEFAULT_GROWTH_RECORDS: GrowthRecord[] = [
  {
    id: 'gr_01',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_cherry_tomato_01',
    plant_name: 'Sweet Million Cherry Tomato',
    plant_height: 12,
    growth_stage: 'Seedling',
    notes: 'Seedling transplanted into 12 inch container with vermicompost mix.',
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=400&q=80',
    recorded_at: new Date(Date.now() - 35 * 86400000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 35 * 86400000).toISOString(),
  },
  {
    id: 'gr_02',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_cherry_tomato_01',
    plant_name: 'Sweet Million Cherry Tomato',
    plant_height: 28,
    growth_stage: 'Vegetative',
    notes: 'Rapid vegetative surge. Stems thickening nicely, tied to support stake.',
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=400&q=80',
    recorded_at: new Date(Date.now() - 20 * 86400000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
  },
  {
    id: 'gr_03',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_cherry_tomato_01',
    plant_name: 'Sweet Million Cherry Tomato',
    plant_height: 46,
    growth_stage: 'Flowering',
    notes: 'First vibrant yellow flower clusters opened. Gentle breeze aiding pollination.',
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=400&q=80',
    recorded_at: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  }
];

// Initial starter harvest records
const DEFAULT_HARVEST_RECORDS: HarvestRecord[] = [
  {
    id: 'hr_01',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_cherry_tomato_01',
    plant_name: 'Sweet Million Cherry Tomato',
    estimated_date: new Date(Date.now() + 25 * 86400000).toISOString().split('T')[0],
    signs_of_maturity: [
      'Glossy deep crimson skin with sweet aroma',
      'Fruit gives slightly when pressed gently',
      'Calix sepals curl upward away from fruit'
    ],
    harvesting_instructions: 'Snip with scissors leaving 1cm stem attached to maintain freshness.',
    notes: 'Anticipating 20-30 sweet cherry tomatoes in the first ripening cluster.',
    created_at: new Date(Date.now() - 40 * 86400000).toISOString(),
  },
  {
    id: 'hr_02',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_chili_03',
    plant_name: 'Thai Bird Eye Chili',
    estimated_date: new Date(Date.now() + 35 * 86400000).toISOString().split('T')[0],
    signs_of_maturity: [
      'Firm peppers turning from deep green to bright scarlet',
      'Crisp snap when pulled with gentle upward twist'
    ],
    harvesting_instructions: 'Harvest with gardening gloves to prevent chili capsaicin on fingers.',
    notes: 'Can pick green for fresh zest or let ripen red for hot spice.',
    created_at: new Date(Date.now() - 35 * 86400000).toISOString(),
  }
];

// Initial scan record
const DEFAULT_SCANS: PlantScan[] = [
  {
    id: 'scan_init_01',
    user_id: DEFAULT_PROFILE.id,
    plant_id: 'plt_chili_03',
    image_url: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80',
    health_score: 78,
    health_status: 'Needs Attention',
    analysis: {
      plantName: 'Thai Bird Eye Chili Pepper',
      scientificName: 'Capsicum annuum',
      commonNames: ['Piri Piri', 'Bird Chili'],
      healthScore: 78,
      healthStatus: 'Needs Attention',
      confidenceScore: 89,
      possibleDisease: 'Early Magnesium Deficiency & Slight Spider Mite Stress',
      possiblePest: 'Possible spider mite webbing on lower leaf joints',
      possibleDeficiency: 'Magnesium (Mg) Interveinal Chlorosis',
      visibleSymptoms: [
        'Pale yellowing between leaf veins while veins stay green',
        'Tiny dry pale speckles on foliage surface',
        'Mild leaf curl on lower tier branches'
      ],
      possibleCauses: [
        'Container soil depletion after prolonged fruiting',
        'Dry hot balcony winds encouraging spider mite reproduction',
        'Leached micronutrients from frequent light waterings'
      ],
      recommendedTreatment: [
        'Dissolve 1 teaspoon Epsom salt (Magnesium sulfate) in 1 liter water and spray foliage at sunset',
        'Spray organic cold-pressed neem oil (5ml/L) under leaves to deter mites',
        'Top-dress with composted organic manure'
      ],
      preventiveMeasures: [
        'Maintain consistent soil moisture without waterlogging',
        'Mist plant foliage during dry hot afternoons to raise humidity',
        'Inspect leaf undersides every 4 days'
      ],
      followUpCare: [
        'Check in 5 days for cessation of mite webbing',
        'Verify that new top leaves emerge solid green'
      ],
      uncertaintyNotes: 'Photo analysis provides high-probability diagnostic guidance. Outdoor lighting glare may exaggerate yellowing.',
      isImageClear: true,
      needsMorePhotos: false
    },
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
  }
];

export class GardenStorageAdapter {
  private static getItem<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private static setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Failed to write to localStorage', e);
    }
  }

  // Profile
  static getProfile(): UserProfile {
    return this.getItem(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE);
  }

  static updateProfile(updates: Partial<UserProfile>): UserProfile {
    const current = this.getProfile();
    const updated = { ...current, ...updates };
    this.setItem(STORAGE_KEYS.PROFILE, updated);
    return updated;
  }

  // Gardens
  static getGardens(): Garden[] {
    return this.getItem(STORAGE_KEYS.GARDENS, DEFAULT_GARDENS);
  }

  static addGarden(garden: Omit<Garden, 'id' | 'created_at'>): Garden {
    const gardens = this.getGardens();
    const newGarden: Garden = {
      ...garden,
      id: 'gdn_' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    gardens.push(newGarden);
    this.setItem(STORAGE_KEYS.GARDENS, gardens);
    return newGarden;
  }

  // Plants
  static getPlants(): Plant[] {
    return this.getItem(STORAGE_KEYS.PLANTS, DEFAULT_PLANTS);
  }

  static getPlantById(id: string): Plant | undefined {
    return this.getPlants().find(p => p.id === id);
  }

  static addPlant(plantData: Omit<Plant, 'id' | 'created_at'>): Plant {
    const plants = this.getPlants();
    const newPlant: Plant = {
      ...plantData,
      id: 'plt_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5),
      created_at: new Date().toISOString(),
    };
    plants.unshift(newPlant);
    this.setItem(STORAGE_KEYS.PLANTS, plants);

    // Automatically generate initial care tasks for this newly added plant!
    this.generateDefaultCareTasks(newPlant);
    
    // Automatically generate harvest estimate
    this.generateHarvestEstimate(newPlant);

    return newPlant;
  }

  static updatePlant(id: string, updates: Partial<Plant>): Plant | null {
    const plants = this.getPlants();
    const index = plants.findIndex(p => p.id === id);
    if (index === -1) return null;

    const updated = { ...plants[index], ...updates, updated_at: new Date().toISOString() };
    plants[index] = updated;
    this.setItem(STORAGE_KEYS.PLANTS, plants);
    return updated;
  }

  static deletePlant(id: string): boolean {
    const plants = this.getPlants();
    const filtered = plants.filter(p => p.id !== id);
    this.setItem(STORAGE_KEYS.PLANTS, filtered);

    // Cascade delete related records
    const care = this.getCareSchedules().filter(c => c.plant_id !== id);
    this.setItem(STORAGE_KEYS.CARE_SCHEDULES, care);

    const growth = this.getGrowthRecords().filter(g => g.plant_id !== id);
    this.setItem(STORAGE_KEYS.GROWTH_RECORDS, growth);

    const harvest = this.getHarvestRecords().filter(h => h.plant_id !== id);
    this.setItem(STORAGE_KEYS.HARVEST_RECORDS, harvest);

    return true;
  }

  // Care Schedules
  static getCareSchedules(): CareSchedule[] {
    return this.getItem(STORAGE_KEYS.CARE_SCHEDULES, DEFAULT_CARE_SCHEDULES);
  }

  static addCareSchedule(schedule: Omit<CareSchedule, 'id' | 'created_at'>): CareSchedule {
    const schedules = this.getCareSchedules();
    const newSchedule: CareSchedule = {
      ...schedule,
      id: 'task_' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    schedules.push(newSchedule);
    this.setItem(STORAGE_KEYS.CARE_SCHEDULES, schedules);
    return newSchedule;
  }

  static toggleCareTask(id: string): CareSchedule | null {
    const schedules = this.getCareSchedules();
    const index = schedules.findIndex(s => s.id === id);
    if (index === -1) return null;

    schedules[index].completed = !schedules[index].completed;
    this.setItem(STORAGE_KEYS.CARE_SCHEDULES, schedules);
    return schedules[index];
  }

  static updateCareSchedule(id: string, updates: Partial<CareSchedule>): CareSchedule | null {
    const schedules = this.getCareSchedules();
    const index = schedules.findIndex(s => s.id === id);
    if (index === -1) return null;

    schedules[index] = { ...schedules[index], ...updates };
    this.setItem(STORAGE_KEYS.CARE_SCHEDULES, schedules);
    return schedules[index];
  }

  static deleteCareSchedule(id: string): boolean {
    const schedules = this.getCareSchedules();
    const filtered = schedules.filter(s => s.id !== id);
    this.setItem(STORAGE_KEYS.CARE_SCHEDULES, filtered);
    return true;
  }

  // Growth Records
  static getGrowthRecords(plantId?: string): GrowthRecord[] {
    const all = this.getItem(STORAGE_KEYS.GROWTH_RECORDS, DEFAULT_GROWTH_RECORDS);
    if (plantId) {
      return all.filter(r => r.plant_id === plantId).sort((a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime());
    }
    return all.sort((a, b) => new Date(b.recorded_at).getTime() - new Date(a.recorded_at).getTime());
  }

  static addGrowthRecord(record: Omit<GrowthRecord, 'id' | 'created_at'>): GrowthRecord {
    const records = this.getItem<GrowthRecord[]>(STORAGE_KEYS.GROWTH_RECORDS, DEFAULT_GROWTH_RECORDS);
    const newRecord: GrowthRecord = {
      ...record,
      id: 'gr_' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    records.push(newRecord);
    this.setItem(STORAGE_KEYS.GROWTH_RECORDS, records);

    // Also update the plant's current growth stage if changed
    this.updatePlant(record.plant_id, { growth_stage: record.growth_stage });

    return newRecord;
  }

  // Harvest Records
  static getHarvestRecords(): HarvestRecord[] {
    return this.getItem(STORAGE_KEYS.HARVEST_RECORDS, DEFAULT_HARVEST_RECORDS);
  }

  static addHarvestRecord(record: Omit<HarvestRecord, 'id' | 'created_at'>): HarvestRecord {
    const records = this.getHarvestRecords();
    const newRecord: HarvestRecord = {
      ...record,
      id: 'hr_' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    records.push(newRecord);
    this.setItem(STORAGE_KEYS.HARVEST_RECORDS, records);
    return newRecord;
  }

  static updateHarvestRecord(id: string, updates: Partial<HarvestRecord>): HarvestRecord | null {
    const records = this.getHarvestRecords();
    const idx = records.findIndex(r => r.id === id);
    if (idx === -1) return null;
    records[idx] = { ...records[idx], ...updates };
    this.setItem(STORAGE_KEYS.HARVEST_RECORDS, records);
    return records[idx];
  }

  // Scans
  static getScans(): PlantScan[] {
    return this.getItem(STORAGE_KEYS.SCANS, DEFAULT_SCANS).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  static addScan(scan: Omit<PlantScan, 'id' | 'created_at'>): PlantScan {
    const scans = this.getScans();
    const newScan: PlantScan = {
      ...scan,
      id: 'scan_' + Date.now().toString(36),
      created_at: new Date().toISOString(),
    };
    scans.unshift(newScan);
    this.setItem(STORAGE_KEYS.SCANS, scans);

    // If linked with a plant, update that plant's health status!
    if (scan.plant_id) {
      this.updatePlant(scan.plant_id, { health_status: scan.health_status });
    }

    return newScan;
  }

  // Chat History
  static getChatHistory(): ChatMessage[] {
    return this.getItem(STORAGE_KEYS.CHAT_HISTORY, [
      {
        id: 'msg_welcome',
        role: 'assistant',
        content: `👋 Hello there! I'm **Sprout**, your GrowMate AI gardening companion.

I'm here to help you cultivate thriving plants right from your home, terrace, or balcony. You can ask me anything about:
- Diagnosing leaf discoloration, pests, or wilting
- Optimal watering schedules for your plants
- Natural, organic homemade fertilizers and compost
- Choosing the right pot size and soil mixtures

What would you like to grow or improve in your garden today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedQuestions: [
          'Why are my tomato leaves turning yellow?',
          'How often should I water coriander in pots?',
          'How do I make organic compost tea at home?',
          'What vegetables are easiest for a balcony garden?'
        ]
      }
    ]);
  }

  static addChatMessage(message: ChatMessage): void {
    const history = this.getChatHistory();
    history.push(message);
    this.setItem(STORAGE_KEYS.CHAT_HISTORY, history);
  }

  static clearChatHistory(): void {
    this.setItem(STORAGE_KEYS.CHAT_HISTORY, []);
  }

  // Automated smart helper generators
  private static generateDefaultCareTasks(plant: Plant): void {
    const today = new Date();
    
    // Watering task
    const nextWater = new Date();
    nextWater.setDate(today.getDate() + (plant.watering_frequency || 2));

    this.addCareSchedule({
      user_id: plant.user_id,
      plant_id: plant.id,
      plant_name: plant.plant_name,
      task_type: 'Watering',
      task_description: `Water around root zone with room-temperature water. Check moisture first.`,
      due_date: nextWater.toISOString().split('T')[0],
      completed: false,
    });

    // Fertilizing task (every 14 days)
    const nextFertilize = new Date();
    nextFertilize.setDate(today.getDate() + 14);

    this.addCareSchedule({
      user_id: plant.user_id,
      plant_id: plant.id,
      plant_name: plant.plant_name,
      task_type: 'Fertilizing',
      task_description: `Top-dress with 2 tbsp organic vermicompost or compost tea.`,
      due_date: nextFertilize.toISOString().split('T')[0],
      completed: false,
    });
  }

  private static generateHarvestEstimate(plant: Plant): void {
    const catalogMatch = CATALOG_PLANTS.find(
      c => c.name.toLowerCase().includes(plant.plant_name.toLowerCase()) || 
           plant.plant_name.toLowerCase().includes(c.name.toLowerCase())
    );

    const growingDays = catalogMatch ? catalogMatch.estimatedGrowingDays : 60;
    const planting = new Date(plant.planting_date || new Date());
    const estimatedDate = new Date(planting.getTime() + growingDays * 86400000);

    this.addHarvestRecord({
      user_id: plant.user_id,
      plant_id: plant.id,
      plant_name: plant.plant_name,
      estimated_date: estimatedDate.toISOString().split('T')[0],
      signs_of_maturity: catalogMatch?.harvestSigns || [
        'Full coloration typical for variety',
        'Firm texture and aromatic fragrance',
        'Separates cleanly from stem with gentle touch'
      ],
      harvesting_instructions: `Harvest in the cool morning using clean pruning shears.`,
      notes: `Estimated ${growingDays} days from initial planting date (${plant.planting_date}).`,
    });
  }
}
