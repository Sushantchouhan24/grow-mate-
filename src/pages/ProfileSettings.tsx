import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  MapPin, 
  Award, 
  Mail, 
  Database, 
  Sparkles, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { ExperienceLevel } from '../types';

export const ProfileSettings: React.FC = () => {
  const { user, updateUserProfile, isSupabaseConnected, logout } = useAuth();
  const { stats, refreshData } = useGarden();
  const { success } = useToast();

  const [name, setName] = useState(user?.full_name || 'Elena Rostova');
  const [city, setCity] = useState(user?.city || 'Portland');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(user?.experience_level || 'Beginner');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await updateUserProfile({
      full_name: name,
      city,
      experience_level: experienceLevel,
    });
    setIsSaving(false);
    success('Profile Updated', 'Your gardener profile changes have been saved.');
  };

  const handleResetData = () => {
    if (window.confirm('Reset all garden data to demo defaults? This will restore initial plants and care schedules.')) {
      localStorage.clear();
      refreshData();
      success('Data Reset', 'Default starter garden restored.');
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
          <Settings className="w-3.5 h-3.5" />
          <span>Gardener Preferences & System Status</span>
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-tight">Profile & System Settings</h1>
        <p className="text-sage/80 text-xs sm:text-sm">
          Manage your personal gardening profile, review database connections, and configure API integrations.
        </p>
      </div>

      {/* Profile Form Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-sage/40">
          <div className="w-10 h-10 rounded-2xl bg-leaf/20 text-forest flex items-center justify-center font-bold text-base">
            {user?.full_name?.charAt(0) || 'G'}
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-forest">Gardener Profile</h2>
            <p className="text-xs text-bark-muted">Your identity and home growing zone</p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-bark-muted absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-bark-muted absolute left-3.5 top-3" />
                <input
                  type="email"
                  disabled
                  value={user?.email || 'gardener@growmate.app'}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage/60 text-xs bg-sage/20 text-bark-muted cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                City / Climate Zone
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-bark-muted absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                Experience Level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
              >
                <option value="Beginner">Beginner (1st Year Gardening)</option>
                <option value="Intermediate">Intermediate (Grown vegetables before)</option>
                <option value="Expert">Expert Green Thumb (Multi-year master)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="bg-forest hover:bg-forest-light text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4 text-leaf-light" />
              <span>{isSaving ? 'Saving...' : 'Save Profile Changes'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Supabase & Gemini Configuration Status (Prompt Section 2 & 20 requirements) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Supabase Status Card */}
        <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-sage/40">
              <div className="flex items-center gap-2.5">
                <Database className="w-5 h-5 text-forest" />
                <h3 className="font-serif text-base font-bold text-forest">Supabase PostgreSQL</h3>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                isSupabaseConnected ? 'bg-leaf/20 text-leaf-dark' : 'bg-amber-100 text-amber-800'
              }`}>
                {isSupabaseConnected ? 'Connected' : 'Local Storage Fallback'}
              </span>
            </div>

            <p className="text-xs text-bark-muted mt-3 leading-relaxed">
              GrowMate includes a complete SQL schema (<code className="text-forest bg-sage/40 px-1 py-0.5 rounded">supabase/schema.sql</code>) with Row Level Security (RLS) policies for all 8 tables.
            </p>

            <div className="mt-3 p-3 rounded-xl bg-[#FAF9F3] border border-sage/60 text-[11px] text-bark-muted space-y-1">
              <p><strong>Configured in:</strong> <code className="text-forest">.env</code></p>
              <p><strong>Variables:</strong> VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY</p>
            </div>
          </div>

          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-leaf font-bold hover:underline flex items-center gap-1 pt-2"
          >
            <span>Open Supabase Console</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Gemini Vision & Chat AI Status Card */}
        <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-sage/40">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-leaf" />
                <h3 className="font-serif text-base font-bold text-forest">Google Gemini AI</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-leaf/20 text-leaf-dark">
                Backend Integrated
              </span>
            </div>

            <p className="text-xs text-bark-muted mt-3 leading-relaxed">
              Backend Express service at <code className="text-forest bg-sage/40 px-1 py-0.5 rounded">server/index.ts</code> proxies AI calls securely to keep keys hidden from frontend code.
            </p>

            <div className="mt-3 p-3 rounded-xl bg-[#FAF9F3] border border-sage/60 text-[11px] text-bark-muted space-y-1">
              <p><strong>Configured in:</strong> <code className="text-forest">.env</code></p>
              <p><strong>Variable:</strong> GEMINI_API_KEY</p>
            </div>
          </div>

          <a
            href="https://aistudio.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-leaf font-bold hover:underline flex items-center gap-1 pt-2"
          >
            <span>Get Free Gemini Key at Google AI Studio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Database Inventory & Reset */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-4">
        <h3 className="font-serif text-lg font-bold text-forest">Garden Database Records</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#FAF9F3] border border-sage/60">
            <span className="text-bark-muted block text-[10px] uppercase font-bold">Plants</span>
            <span className="font-serif text-lg font-bold text-forest">{stats.totalPlants}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF9F3] border border-sage/60">
            <span className="text-bark-muted block text-[10px] uppercase font-bold">Care Tasks</span>
            <span className="font-serif text-lg font-bold text-forest">{stats.todayTasksCount + stats.completedTasksCount}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF9F3] border border-sage/60">
            <span className="text-bark-muted block text-[10px] uppercase font-bold">AI Scans</span>
            <span className="font-serif text-lg font-bold text-forest">{stats.totalScansCount}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF9F3] border border-sage/60">
            <span className="text-bark-muted block text-[10px] uppercase font-bold">Harvests</span>
            <span className="font-serif text-lg font-bold text-forest">{stats.upcomingHarvestCount}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-sage/40 flex justify-between items-center">
          <button
            onClick={handleResetData}
            className="px-4 py-2 rounded-xl border border-sage/80 text-bark-muted hover:text-bark hover:bg-sage/30 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Demo Data</span>
          </button>

          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};
