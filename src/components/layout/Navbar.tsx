import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  Sprout, 
  Menu, 
  X, 
  ScanLine, 
  Sparkles, 
  Bot, 
  Bell, 
  Search,
  Database,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useGarden } from '../../context/GardenContext';

export const Navbar: React.FC = () => {
  const { user, isSupabaseConnected } = useAuth();
  const { stats, careSchedules } = useGarden();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const pendingTasks = careSchedules.filter(t => !t.completed).slice(0, 4);

  return (
    <header className="sticky top-0 z-20 bg-cream/90 backdrop-blur-md border-b border-sage/60 px-4 sm:px-6 py-3.5 transition-all">
      <div className="flex items-center justify-between max-w-7xl mx-auto gap-4">
        {/* Left: Mobile Toggle & Mobile Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-bark hover:bg-sage/50 lg:hidden transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link to="/dashboard" className="flex items-center gap-2.5 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center text-white">
              <Sprout className="w-5 h-5 text-leaf-light" />
            </div>
            <span className="font-serif font-bold text-lg text-forest">GrowMate</span>
          </Link>

          {/* Quick Search trigger or Tagline on Desktop */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-bark-muted">
            <span className="font-serif italic text-sm text-forest font-medium">"Grow Your Own Green World."</span>
            <span className="text-sage-dark">•</span>
            <span>Portland, OR (Mild Tempered)</span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Supabase Status Pill */}
          <div 
            title={isSupabaseConnected ? "Connected to Supabase PostgreSQL" : "Running on Local Storage (Configure .env for Supabase)"}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
              isSupabaseConnected 
                ? 'bg-leaf/10 border-leaf/30 text-forest' 
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <Database className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-[120px]">
              {isSupabaseConnected ? 'Supabase Live' : 'Local Storage'}
            </span>
          </div>

          {/* Quick AI Plant Scanner Action */}
          <Link
            to="/scanner"
            className="flex items-center gap-2 bg-forest text-white hover:bg-forest-light px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm hover:shadow"
          >
            <ScanLine className="w-4 h-4 text-leaf-light" />
            <span className="hidden sm:inline">Scan Plant</span>
            <span className="sm:hidden">Scan</span>
          </Link>

          {/* AI Chatbot Quick Link */}
          <Link
            to="/chat"
            className="p-2 sm:p-2.5 rounded-xl bg-sage/60 text-forest hover:bg-sage transition-colors relative"
            title="Ask AI Sprout"
          >
            <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-forest" />
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 sm:p-2.5 rounded-xl bg-sage/60 text-forest hover:bg-sage transition-colors relative"
              aria-label="View Tasks and Notifications"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-forest" />
              {stats.todayTasksCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-leaf text-white font-bold text-[10px] rounded-full flex items-center justify-center border-2 border-white">
                  {stats.todayTasksCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-sage/60 p-4 z-40 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-sage/40">
                  <h3 className="font-semibold text-sm text-forest">Upcoming Care Tasks</h3>
                  <Link 
                    to="/scheduler" 
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-leaf font-medium hover:underline"
                  >
                    View All
                  </Link>
                </div>
                <div className="mt-3 space-y-2 max-h-60 overflow-y-auto">
                  {pendingTasks.length > 0 ? (
                    pendingTasks.map((task) => (
                      <div key={task.id} className="p-2.5 rounded-xl bg-sage/30 hover:bg-sage/50 transition-colors text-xs flex items-start gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-leaf mt-1.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-bark">{task.task_type}: {task.plant_name}</p>
                          <p className="text-bark-muted text-[11px] mt-0.5 line-clamp-1">{task.task_description}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-xs text-bark-muted">
                      <CheckCircle2 className="w-8 h-8 text-leaf mx-auto mb-2 opacity-60" />
                      All caught up! No urgent tasks pending.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Avatar */}
          <Link
            to="/settings"
            className="flex items-center gap-2 pl-1 group"
            title="Profile & Settings"
          >
            <div className="w-9 h-9 rounded-xl bg-forest text-white font-semibold flex items-center justify-center text-sm shadow-sm group-hover:ring-2 group-hover:ring-leaf transition-all">
              {user?.full_name?.charAt(0) || 'G'}
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-sage/60 pb-2 space-y-1">
          <NavLink
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/scanner"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-forest font-semibold bg-leaf/20"
          >
            <span>AI Plant Scanner</span>
            <span className="text-[10px] bg-leaf text-white px-2 py-0.5 rounded-full font-bold">AI</span>
          </NavLink>
          <NavLink
            to="/recommendations"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Plant Recommendations
          </NavLink>
          <NavLink
            to="/garden"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            My Garden ({stats.totalPlants})
          </NavLink>
          <NavLink
            to="/scheduler"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Smart Care Scheduler ({stats.todayTasksCount})
          </NavLink>
          <NavLink
            to="/growth"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Plant Growth Tracker
          </NavLink>
          <NavLink
            to="/soil"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Soil & Fertilizer Assistant
          </NavLink>
          <NavLink
            to="/harvest"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Harvest Predictor
          </NavLink>
          <NavLink
            to="/chat"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            AI Gardening Chatbot
          </NavLink>
          <NavLink
            to="/settings"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark hover:bg-sage/50"
          >
            Profile & Settings
          </NavLink>
          <NavLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-bark-muted hover:bg-sage/50"
          >
            Return to Home Page
          </NavLink>
        </div>
      )}
    </header>
  );
};
