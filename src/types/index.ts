export type PlantCategory = 'Vegetables' | 'Fruits' | 'Herbs' | 'Flowers' | 'Succulents' | 'Other';
export type GrowthStage = 'Seedling' | 'Vegetative' | 'Flowering' | 'Fruiting' | 'Harvesting' | 'Mature';
export type HealthStatus = 'Healthy' | 'Needs Attention' | 'Critical';
export type LocationType = 'Balcony' | 'Terrace' | 'Indoor' | 'Backyard' | 'Community Plot';
export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Expert';
export type CareTaskType = 'Watering' | 'Fertilizing' | 'Pruning' | 'Repotting' | 'Pest Control' | 'General Maintenance';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  city: string;
  experience_level: ExperienceLevel;
  created_at: string;
}

export interface Garden {
  id: string;
  user_id: string;
  garden_name: string;
  location_type: LocationType;
  created_at: string;
}

export interface Plant {
  id: string;
  user_id: string;
  garden_id?: string;
  plant_name: string;
  category: PlantCategory;
  variety?: string;
  planting_date: string;
  sunlight_hours: number;
  watering_frequency: number; // in days
  pot_size: string;
  growth_stage: GrowthStage;
  image_url?: string;
  notes?: string;
  health_status?: HealthStatus;
  created_at: string;
  updated_at?: string;
}

export interface PlantScanAnalysis {
  plantName: string;
  scientificName?: string;
  commonNames?: string[];
  healthScore: number; // 0 to 100
  healthStatus: HealthStatus;
  confidenceScore?: number; // 0 to 100
  possibleDisease?: string | null;
  possiblePest?: string | null;
  possibleDeficiency?: string | null;
  visibleSymptoms: string[];
  possibleCauses: string[];
  recommendedTreatment: string[];
  preventiveMeasures: string[];
  followUpCare: string[];
  uncertaintyNotes?: string;
  isImageClear: boolean;
  needsMorePhotos?: boolean;
}

export interface PlantScan {
  id: string;
  user_id: string;
  plant_id?: string;
  image_url: string;
  health_score: number;
  health_status: HealthStatus;
  analysis: PlantScanAnalysis;
  created_at: string;
}

export interface CareSchedule {
  id: string;
  user_id: string;
  plant_id: string;
  plant_name?: string;
  task_type: CareTaskType;
  task_description: string;
  due_date: string; // YYYY-MM-DD
  completed: boolean;
  created_at: string;
}

export interface GrowthRecord {
  id: string;
  user_id: string;
  plant_id: string;
  plant_name?: string;
  plant_height: number; // in cm
  growth_stage: GrowthStage;
  notes: string;
  image_url?: string;
  recorded_at: string; // YYYY-MM-DD
  created_at: string;
}

export interface HarvestRecord {
  id: string;
  user_id: string;
  plant_id: string;
  plant_name?: string;
  estimated_date: string; // YYYY-MM-DD
  actual_date?: string;
  days_remaining?: number;
  signs_of_maturity?: string[];
  harvesting_instructions?: string;
  notes?: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  user_id?: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedQuestions?: string[];
}

export interface PlantRecommendationRequest {
  location: LocationType;
  space: string;
  sunlightHours: number;
  city: string;
  experienceLevel: ExperienceLevel;
  category: PlantCategory;
}

export interface PlantRecommendation {
  id: string;
  name: string;
  scientificName: string;
  category: PlantCategory;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  sunlightRequirements: string;
  waterRequirements: string;
  suitablePotSize: string;
  estimatedGrowingDuration: string;
  imageUrl: string;
  description: string;
  growingInstructions: string[];
  whySuitable: string;
}

export interface SoilRecommendation {
  soilMixName: string;
  proportions: { component: string; percentage: number; description: string }[];
  phRange: string;
  drainage: string;
  organicFertilizers: { name: string; frequency: string; benefit: string; application: string }[];
  compostingTips: string[];
  pestPrevention: string[];
}
