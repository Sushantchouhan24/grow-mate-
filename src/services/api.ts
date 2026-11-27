import { PlantScanAnalysis, PlantRecommendation, PlantRecommendationRequest } from '../types';

const API_BASE = '/api';

export interface ScanApiResponse {
  success: boolean;
  provider: string;
  data: PlantScanAnalysis;
}

export interface ChatApiResponse {
  success: boolean;
  provider: string;
  reply: string;
  suggestedQuestions: string[];
}

export interface RecommendApiResponse {
  success: boolean;
  provider: string;
  recommendations: PlantRecommendation[];
}

export const apiService = {
  // Check backend server status
  async checkHealth(): Promise<{ status: string; geminiConfigured: boolean }> {
    try {
      const res = await fetch(`${API_BASE}/health`);
      if (!res.ok) throw new Error('Backend offline');
      return await res.json();
    } catch {
      return { status: 'offline', geminiConfigured: false };
    }
  },

  // AI Plant Scanner (Image Vision)
  async scanPlant(imageBase64: string, mimeType = 'image/jpeg', plantContext?: { name: string }): Promise<ScanApiResponse> {
    const res = await fetch(`${API_BASE}/ai/scan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64, mimeType, plantContext }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Scan request failed' }));
      throw new Error(err.error || 'Failed to analyze plant photo.');
    }

    return await res.json();
  },

  // AI Gardening Chatbot
  async sendChatMessage(
    message: string, 
    history: { role: string; content: string }[],
    userGardens: any[] = [],
    userPlants: any[] = []
  ): Promise<ChatApiResponse> {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history, userGardens, userPlants }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Chat request failed' }));
      throw new Error(err.error || 'Failed to get AI gardening response.');
    }

    return await res.json();
  },

  // AI Plant Recommendations
  async getRecommendations(criteria: PlantRecommendationRequest): Promise<RecommendApiResponse> {
    const res = await fetch(`${API_BASE}/ai/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(criteria),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Recommendation request failed' }));
      throw new Error(err.error || 'Failed to fetch plant recommendations.');
    }

    return await res.json();
  }
};
