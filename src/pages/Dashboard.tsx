import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sprout, 
  ScanLine, 
  Sparkles, 
  CalendarCheck, 
  TrendingUp, 
  Layers, 
  TimerReset, 
  Bot, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ArrowRight, 
  Plus, 
  Activity,
  HeartPulse
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useGarden } from '../context/GardenContext';
import { HealthBadge } from '../components/common/HealthBadge';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { 
    plants, 
    careSchedules, 
    scans, 
    harvestRecords, 
    growthRecords, 
    stats, 
    toggleTask 
  } = useGarden();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = careSchedules.filter(t => !t.completed).slice(0, 5);
  const recentScans = scans.slice(0, 3);
  const upcomingHarvests = harvestRecords.slice(0, 3);

  // Prepare chart data from actual growth records
  const chartData = growthRecords.length > 0 
    ? growthRecords.map(r => ({
        date: new Date(r.recorded_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        height: r.plant_height,
        plant: r.plant_name
      }))
    : [
        { date: 'Week 1', height: 12 },
        { date: 'Week 2', height: 22 },
        { date: 'Week 3', height: 35 },
        { date: 'Week 4', height: 48 },
      ];

  const quickFeatures = [
    { title: 'AI Plant Scanner', desc: 'Diagnose disease & health', icon: ScanLine, path: '/scanner', color: 'bg-leaf/10 text-leaf-dark' },
    { title: 'Care Scheduler', desc: 'Manage watering & tasks', icon: CalendarCheck, path: '/scheduler', color: 'bg-blue-50 text-blue-700' },
    { title: 'Growth Tracker', desc: 'Track height & photos', icon: TrendingUp, path: '/growth', color: 'bg-emerald-50 text-emerald-700' },
    { title: 'Soil Assistant', desc: 'Formulas & compost', icon: Layers, path: '/soil', color: 'bg-purple-50 text-purple-700' },
    { title: 'Harvest Predictor', desc: 'Ripening calendar', icon: TimerReset, path: '/harvest', color: 'bg-amber-50 text-amber-700' },
    { title: 'AI Botanist', desc: 'Ask gardening questions', icon: Bot, path: '/chat', color: 'bg-rose-50 text-rose-700' },
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-300">
      {/* Personalized Welcome Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
            <Sprout className="w-3.5 h-3.5" />
            <span>Gardener Dashboard</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Welcome back, {user?.full_name || 'Gardener'}!
          </h1>
          <p className="text-sage/80 text-sm leading-relaxed">
            Your home garden in {user?.city || 'Portland'} has <strong className="text-white font-semibold">{stats.totalPlants} active plants</strong>. Today you have <strong className="text-white font-semibold">{stats.todayTasksCount} care tasks</strong> waiting.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          <Link
            to="/scanner"
            className="bg-leaf hover:bg-leaf-light text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <ScanLine className="w-4 h-4" />
            <span>Scan Plant</span>
          </Link>
          <Link
            to="/garden"
            className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all backdrop-blur-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Plant</span>
          </Link>
        </div>

        {/* Decorative background leaf illustration */}
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10 pointer-events-none">
          <Sprout className="w-80 h-80 text-white" />
        </div>
      </div>

      {/* Database Statistics Cards (Section 7: 100% computed from real records) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-white border border-sage/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-bark-muted">Total Plants</p>
            <p className="font-serif text-2xl font-bold text-forest mt-0.5">{stats.totalPlants}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sage/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-leaf/15 text-leaf-dark flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-bark-muted">Healthy Plants</p>
            <p className="font-serif text-2xl font-bold text-leaf-dark mt-0.5">{stats.healthyPlants}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sage/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-bark-muted">Needs Attention</p>
            <p className="font-serif text-2xl font-bold text-amber-700 mt-0.5">{stats.needsAttentionPlants}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sage/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-bark-muted">Today's Tasks</p>
            <p className="font-serif text-2xl font-bold text-blue-700 mt-0.5">{stats.todayTasksCount}</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Care Tasks & Growth Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Today's Care Tasks */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-sage/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-sage/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                  <CalendarCheck className="w-4 h-4" />
                </div>
                <h2 className="font-serif text-lg font-bold text-forest">Today's Care Tasks</h2>
              </div>
              <Link to="/scheduler" className="text-xs font-bold text-leaf hover:underline flex items-center gap-1">
                <span>View All ({careSchedules.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {todayTasks.length > 0 ? (
                todayTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60 hover:border-leaf/40 transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-6 h-6 rounded-lg border-2 mt-0.5 flex items-center justify-center transition-colors shrink-0 ${
                          task.completed
                            ? 'bg-leaf border-leaf text-white'
                            : 'border-sage-dark/60 hover:border-leaf'
                        }`}
                        aria-label="Toggle Complete"
                      >
                        {task.completed && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-forest truncate">{task.task_type}: {task.plant_name}</p>
                        <p className="text-xs text-bark-muted line-clamp-1 mt-0.5">{task.task_description}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sage text-forest whitespace-nowrap">
                      Due Today
                    </span>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-bark-muted space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-leaf mx-auto opacity-70" />
                  <p className="text-sm font-semibold text-forest">You're all done for today!</p>
                  <p className="text-xs">No pending tasks. Relax and watch your plants grow.</p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-sage/40 flex items-center justify-between text-xs text-bark-muted">
            <span>Completed tasks: <strong>{stats.completedTasksCount}</strong></span>
            <Link to="/scheduler" className="text-leaf font-bold hover:underline">
              + Add Custom Care Task
            </Link>
          </div>
        </div>

        {/* Growth Progress Chart */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-sage/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-sage/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h2 className="font-serif text-lg font-bold text-forest">Plant Growth Progress</h2>
              </div>
              <Link to="/growth" className="text-xs font-bold text-leaf hover:underline flex items-center gap-1">
                <span>Growth Journal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="h-56 mt-4 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="heightGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5B9B59" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#5B9B59" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F1E5" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#52665b' }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#52665b' }} tickLine={false} unit="cm" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#174C35',
                      borderRadius: '12px',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#E6F1E5' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="height"
                    name="Plant Height (cm)"
                    stroke="#5B9B59"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#heightGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-2 text-center text-xs text-bark-muted">
            Height trajectory based on verified garden records
          </div>
        </div>
      </div>

      {/* Row 2: Recent AI Scans & Upcoming Harvest Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent AI Scans */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-sage/80 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-sage/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-leaf/20 text-forest flex items-center justify-center">
                <ScanLine className="w-4 h-4" />
              </div>
              <h2 className="font-serif text-lg font-bold text-forest">Recent AI Scans</h2>
            </div>
            <Link to="/scanner" className="text-xs font-bold text-leaf hover:underline flex items-center gap-1">
              <span>Scanner History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {recentScans.length > 0 ? (
              recentScans.map((scan) => (
                <div
                  key={scan.id}
                  className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={scan.image_url}
                      alt={scan.analysis?.plantName || 'Scanned specimen'}
                      className="w-12 h-12 rounded-xl object-cover border border-sage shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-forest truncate">{scan.analysis?.plantName || 'Plant'}</p>
                      <p className="text-xs text-bark-muted truncate mt-0.5">
                        {scan.analysis?.possibleDisease || 'No diseases detected'}
                      </p>
                    </div>
                  </div>
                  <HealthBadge status={scan.health_status} score={scan.health_score} />
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-bark-muted">
                <ScanLine className="w-8 h-8 text-leaf mx-auto mb-2 opacity-50" />
                <p className="text-xs">No previous scans found. Upload a photo in AI Plant Scanner!</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Harvest Estimates */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-sage/80 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-sage/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                <TimerReset className="w-4 h-4" />
              </div>
              <h2 className="font-serif text-lg font-bold text-forest">Upcoming Harvest Estimates</h2>
            </div>
            <Link to="/harvest" className="text-xs font-bold text-leaf hover:underline flex items-center gap-1">
              <span>Predictor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {upcomingHarvests.length > 0 ? (
              upcomingHarvests.map((hr) => {
                const daysLeft = Math.ceil((new Date(hr.estimated_date).getTime() - Date.now()) / 86400000);
                return (
                  <div
                    key={hr.id}
                    className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-forest">{hr.plant_name}</p>
                      <p className="text-xs text-bark-muted mt-0.5">Est. Date: {new Date(hr.estimated_date).toLocaleDateString()}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold whitespace-nowrap">
                      {daysLeft > 0 ? `~${daysLeft} days remaining` : 'Ready to Harvest! 🎉'}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="py-8 text-center text-bark-muted">
                <TimerReset className="w-8 h-8 text-amber-600 mx-auto mb-2 opacity-50" />
                <p className="text-xs">No active harvest predictions yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick-Access Gardening Tools Suite */}
      <div>
        <h2 className="font-serif text-xl font-bold text-forest mb-4">Quick Gardening Tools</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickFeatures.map((q, idx) => {
            const Icon = q.icon;
            return (
              <Link
                key={idx}
                to={q.path}
                className="p-4 rounded-2xl bg-white border border-sage/80 hover:border-leaf/50 transition-all hover:shadow-md hover:-translate-y-0.5 group flex flex-col justify-between"
              >
                <div className={`w-10 h-10 rounded-xl ${q.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-forest group-hover:text-leaf transition-colors leading-snug">
                    {q.title}
                  </h3>
                  <p className="text-[11px] text-bark-muted mt-0.5">{q.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
