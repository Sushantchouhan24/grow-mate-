import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Sprout, 
  LayoutDashboard, 
  ScanLine, 
  Sparkles, 
  Flower2, 
  CalendarCheck, 
  TrendingUp, 
  Layers, 
  TimerReset, 
  Bot, 
  Settings, 
  LogOut, 
  Home,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useGarden } from '../../context/GardenContext';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const { stats } = useGarden();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Plant Scanner', path: '/scanner', icon: ScanLine, highlight: true },
    { name: 'Recommendations', path: '/recommendations', icon: Sparkles },
    { name: 'My Garden', path: '/garden', icon: Flower2, count: stats.totalPlants },
    { name: 'Care Scheduler', path: '/scheduler', icon: CalendarCheck, count: stats.todayTasksCount },
    { name: 'Growth Tracker', path: '/growth', icon: TrendingUp },
    { name: 'Soil & Fertilizer', path: '/soil', icon: Layers },
    { name: 'Harvest Predictor', path: '/harvest', icon: TimerReset },
    { name: 'AI Chatbot', path: '/chat', icon: Bot },
    { name: 'Settings & Profile', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-forest text-white flex-col hidden lg:flex shrink-0 h-screen sticky top-0 border-r border-forest-dark/30 z-30 shadow-xl">
      {/* Brand Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <NavLink to="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-leaf flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight text-white leading-tight">GrowMate</h1>
            <p className="text-[11px] text-sage/70 font-medium">Your Green Companion</p>
          </div>
        </NavLink>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5 custom-scrollbar">
        <div className="text-[11px] uppercase font-bold text-sage/50 px-3 py-1 tracking-wider">
          Gardening Suite
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-white/15 text-white shadow-inner font-semibold border-l-4 border-leaf'
                    : 'text-sage/80 hover:bg-white/10 hover:text-white'
                } ${item.highlight ? 'bg-leaf/20 hover:bg-leaf/30 text-white' : ''}`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${item.highlight ? 'text-leaf-light' : ''}`} />
                <span>{item.name}</span>
              </div>
              {item.count !== undefined && item.count > 0 && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-leaf text-white font-semibold">
                  {item.count}
                </span>
              )}
              {item.highlight && !item.count && (
                <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-leaf-light text-forest font-bold">
                  AI
                </span>
              )}
            </NavLink>
          );
        })}

        <div className="pt-4 text-[11px] uppercase font-bold text-sage/50 px-3 py-1 tracking-wider">
          Explore
        </div>
        <NavLink
          to="/"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-sm font-medium text-sage/80 hover:bg-white/10 hover:text-white transition-all"
        >
          <div className="flex items-center gap-3">
            <Home className="w-5 h-5" />
            <span>Home Page</span>
          </div>
          <ChevronRight className="w-4 h-4 text-sage/40" />
        </NavLink>
      </nav>

      {/* User Footer Profile & Sign out */}
      <div className="p-4 border-t border-white/10 bg-forest-dark/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-leaf-light/30 border border-leaf-light/50 flex items-center justify-center text-white font-semibold text-sm shrink-0">
              {user?.full_name?.charAt(0) || 'G'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white truncate leading-tight">
                {user?.full_name || 'Gardener'}
              </p>
              <p className="text-[11px] text-sage/60 truncate">
                {user?.experience_level || 'Beginner'} • {user?.city || 'Portland'}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-2 rounded-lg text-sage/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
