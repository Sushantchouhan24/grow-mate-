import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { 
  Plant, 
  Garden, 
  CareSchedule, 
  GrowthRecord, 
  HarvestRecord, 
  PlantScan, 
  ChatMessage 
} from '../types';
import { GardenStorageAdapter } from '../services/storageAdapter';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

interface GardenStats {
  totalPlants: number;
  healthyPlants: number;
  needsAttentionPlants: number;
  criticalPlants: number;
  todayTasksCount: number;
  completedTasksCount: number;
  upcomingHarvestCount: number;
  totalScansCount: number;
}

interface GardenContextType {
  gardens: Garden[];
  plants: Plant[];
  careSchedules: CareSchedule[];
  growthRecords: GrowthRecord[];
  harvestRecords: HarvestRecord[];
  scans: PlantScan[];
  chatHistory: ChatMessage[];
  stats: GardenStats;
  
  // Plant operations
  addPlant: (plant: Omit<Plant, 'id' | 'created_at' | 'user_id'>) => Plant;
  updatePlant: (id: string, updates: Partial<Plant>) => Plant | null;
  deletePlant: (id: string) => boolean;
  getPlant: (id: string) => Plant | undefined;

  // Care operations
  toggleTask: (id: string) => void;
  addCareSchedule: (task: Omit<CareSchedule, 'id' | 'created_at' | 'user_id'>) => CareSchedule;
  updateCareSchedule: (id: string, updates: Partial<CareSchedule>) => void;
  deleteCareSchedule: (id: string) => void;

  // Growth operations
  addGrowthRecord: (record: Omit<GrowthRecord, 'id' | 'created_at' | 'user_id'>) => GrowthRecord;

  // Harvest operations
  addHarvestRecord: (record: Omit<HarvestRecord, 'id' | 'created_at' | 'user_id'>) => HarvestRecord;
  updateHarvestRecord: (id: string, updates: Partial<HarvestRecord>) => void;

  // Scan operations
  saveScan: (scan: Omit<PlantScan, 'id' | 'created_at' | 'user_id'>) => PlantScan;

  // Chat operations
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;

  // Refresh
  refreshData: () => void;
}

const GardenContext = createContext<GardenContextType | undefined>(undefined);

export const GardenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { success } = useToast();

  const [gardens, setGardens] = useState<Garden[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [careSchedules, setCareSchedules] = useState<CareSchedule[]>([]);
  const [growthRecords, setGrowthRecords] = useState<GrowthRecord[]>([]);
  const [harvestRecords, setHarvestRecords] = useState<HarvestRecord[]>([]);
  const [scans, setScans] = useState<PlantScan[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const refreshData = useCallback(() => {
    setGardens(GardenStorageAdapter.getGardens());
    setPlants(GardenStorageAdapter.getPlants());
    setCareSchedules(GardenStorageAdapter.getCareSchedules());
    setGrowthRecords(GardenStorageAdapter.getGrowthRecords());
    setHarvestRecords(GardenStorageAdapter.getHarvestRecords());
    setScans(GardenStorageAdapter.getScans());
    setChatHistory(GardenStorageAdapter.getChatHistory());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData, user]);

  // Derived real-time database stats (Section 7 requirement: no hardcoded numbers!)
  const stats: GardenStats = {
    totalPlants: plants.length,
    healthyPlants: plants.filter(p => !p.health_status || p.health_status === 'Healthy').length,
    needsAttentionPlants: plants.filter(p => p.health_status === 'Needs Attention').length,
    criticalPlants: plants.filter(p => p.health_status === 'Critical').length,
    todayTasksCount: careSchedules.filter(t => !t.completed).length,
    completedTasksCount: careSchedules.filter(t => t.completed).length,
    upcomingHarvestCount: harvestRecords.length,
    totalScansCount: scans.length,
  };

  // Plant operations
  const addPlant = (plantData: Omit<Plant, 'id' | 'created_at' | 'user_id'>) => {
    const userId = user?.id || 'usr_default_gardener';
    const newPlant = GardenStorageAdapter.addPlant({
      ...plantData,
      user_id: userId,
    });
    refreshData();
    success('Plant Added to Garden!', `${newPlant.plant_name} has been successfully added.`);
    return newPlant;
  };

  const updatePlant = (id: string, updates: Partial<Plant>) => {
    const updated = GardenStorageAdapter.updatePlant(id, updates);
    refreshData();
    return updated;
  };

  const deletePlant = (id: string) => {
    const res = GardenStorageAdapter.deletePlant(id);
    refreshData();
    return res;
  };

  const getPlant = (id: string) => {
    return plants.find(p => p.id === id);
  };

  // Care operations
  const toggleTask = (id: string) => {
    const task = GardenStorageAdapter.toggleCareTask(id);
    refreshData();
    if (task?.completed) {
      // Trigger joyful celebration confetti
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#5B9B59', '#174C35', '#E6F1E5', '#FFD700']
        });
      } catch {}
      success('Task Completed! 🌱', `Great job caring for your ${task.plant_name || 'plant'}.`);
    }
  };

  const addCareSchedule = (task: Omit<CareSchedule, 'id' | 'created_at' | 'user_id'>) => {
    const userId = user?.id || 'usr_default_gardener';
    const newSchedule = GardenStorageAdapter.addCareSchedule({
      ...task,
      user_id: userId,
    });
    refreshData();
    return newSchedule;
  };

  const updateCareSchedule = (id: string, updates: Partial<CareSchedule>) => {
    GardenStorageAdapter.updateCareSchedule(id, updates);
    refreshData();
  };

  const deleteCareSchedule = (id: string) => {
    GardenStorageAdapter.deleteCareSchedule(id);
    refreshData();
  };

  // Growth operations
  const addGrowthRecord = (record: Omit<GrowthRecord, 'id' | 'created_at' | 'user_id'>) => {
    const userId = user?.id || 'usr_default_gardener';
    const newRecord = GardenStorageAdapter.addGrowthRecord({
      ...record,
      user_id: userId,
    });
    refreshData();
    success('Growth Logged!', `New measurement and photo saved.`);
    return newRecord;
  };

  // Harvest operations
  const addHarvestRecord = (record: Omit<HarvestRecord, 'id' | 'created_at' | 'user_id'>) => {
    const userId = user?.id || 'usr_default_gardener';
    const newRecord = GardenStorageAdapter.addHarvestRecord({
      ...record,
      user_id: userId,
    });
    refreshData();
    return newRecord;
  };

  const updateHarvestRecord = (id: string, updates: Partial<HarvestRecord>) => {
    GardenStorageAdapter.updateHarvestRecord(id, updates);
    refreshData();
  };

  // Scan operations
  const saveScan = (scan: Omit<PlantScan, 'id' | 'created_at' | 'user_id'>) => {
    const userId = user?.id || 'usr_default_gardener';
    const newScan = GardenStorageAdapter.addScan({
      ...scan,
      user_id: userId,
    });
    refreshData();
    return newScan;
  };

  // Chat operations
  const addChatMessage = (msg: ChatMessage) => {
    GardenStorageAdapter.addChatMessage(msg);
    setChatHistory(prev => [...prev, msg]);
  };

  const clearChat = () => {
    GardenStorageAdapter.clearChatHistory();
    setChatHistory([]);
  };

  return (
    <GardenContext.Provider
      value={{
        gardens,
        plants,
        careSchedules,
        growthRecords,
        harvestRecords,
        scans,
        chatHistory,
        stats,
        addPlant,
        updatePlant,
        deletePlant,
        getPlant,
        toggleTask,
        addCareSchedule,
        updateCareSchedule,
        deleteCareSchedule,
        addGrowthRecord,
        addHarvestRecord,
        updateHarvestRecord,
        saveScan,
        addChatMessage,
        clearChat,
        refreshData,
      }}
    >
      {children}
    </GardenContext.Provider>
  );
};

export const useGarden = () => {
  const context = useContext(GardenContext);
  if (!context) {
    throw new Error('useGarden must be used within a GardenProvider');
  }
  return context;
};
