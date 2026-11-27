import React from 'react';
import { HealthStatus, GrowthStage } from '../../types';

export const HealthBadge: React.FC<{ status?: HealthStatus; score?: number }> = ({ status = 'Healthy', score }) => {
  const styles = {
    Healthy: 'bg-leaf/15 text-leaf-dark border-leaf/30',
    'Needs Attention': 'bg-amber-100 text-amber-800 border-amber-300',
    Critical: 'bg-red-100 text-red-800 border-red-300',
  };

  const dots = {
    Healthy: 'bg-leaf',
    'Needs Attention': 'bg-amber-500',
    Critical: 'bg-red-500',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      <span>{status}</span>
      {score !== undefined && <span className="opacity-75 font-normal">({score}%)</span>}
    </span>
  );
};

export const GrowthStageBadge: React.FC<{ stage: GrowthStage }> = ({ stage }) => {
  const styles: Record<GrowthStage, string> = {
    Seedling: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Vegetative: 'bg-leaf/15 text-leaf-dark border-leaf/30',
    Flowering: 'bg-purple-50 text-purple-700 border-purple-200',
    Fruiting: 'bg-amber-50 text-amber-700 border-amber-200',
    Harvesting: 'bg-orange-50 text-orange-700 border-orange-200',
    Mature: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${styles[stage] || 'bg-gray-100 text-gray-700'}`}>
      🌱 {stage}
    </span>
  );
};
