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
  ShieldCheck, 
  ArrowRight, 
  HeartHandshake, 
  Leaf, 
  SunMedium, 
  Droplets,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: ScanLine,
      title: 'AI Plant Scanner',
      desc: 'Instantly identify plants and detect pests, diseases, or deficiencies from a simple photo using Google Gemini vision AI.',
      color: 'bg-leaf/10 text-leaf-dark',
      link: '/scanner'
    },
    {
      icon: Sparkles,
      title: 'Personalized Recommendations',
      desc: 'Discover plants that naturally thrive in your balcony, terrace, or backyard based on sunlight hours, city climate, and container size.',
      color: 'bg-emerald-50 text-emerald-700',
      link: '/recommendations'
    },
    {
      icon: CalendarCheck,
      title: 'Smart Care Scheduler',
      desc: 'Never forget to water, fertilize, or prune again. Automated reminders adjusted specifically to your plant varieties.',
      color: 'bg-blue-50 text-blue-700',
      link: '/scheduler'
    },
    {
      icon: TrendingUp,
      title: 'Plant Growth Tracker',
      desc: 'Record weekly height progress, log growth stages from seedling to harvest, and visually compare transformation photos.',
      color: 'bg-amber-50 text-amber-700',
      link: '/growth'
    },
    {
      icon: Layers,
      title: 'Soil & Organic Fertilizer Guide',
      desc: 'Master potting mixtures, vermicompost, homemade compost teas, and safe natural pest deterrents.',
      color: 'bg-purple-50 text-purple-700',
      link: '/soil'
    },
    {
      icon: TimerReset,
      title: 'Harvest Predictor',
      desc: 'Accurately forecast when your fruits, herbs, and vegetables will ripen, with step-by-step maturity checklists.',
      color: 'bg-rose-50 text-rose-700',
      link: '/harvest'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F3] text-bark flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-sage/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-forest flex items-center justify-center text-white shadow-md">
              <Sprout className="w-6 h-6 text-leaf-light" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-forest">GrowMate</span>
              <p className="text-[11px] text-forest/70 font-semibold uppercase tracking-wider">Home Gardening AI</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-bark">
            <a href="#features" className="hover:text-forest transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-forest transition-colors">How It Works</a>
            <a href="#why-growmate" className="hover:text-forest transition-colors">Why GrowMate</a>
            <Link to="/chat" className="flex items-center gap-1.5 text-leaf hover:text-leaf-dark">
              <Bot className="w-4 h-4" />
              <span>Ask Sprout AI</span>
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="bg-forest text-white hover:bg-forest-light px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-forest hover:text-forest-dark font-semibold text-sm px-4 py-2 rounded-xl transition-colors hidden sm:block"
                >
                  Log In
                </Link>
                <Link
                  to="/login?mode=register"
                  className="bg-forest text-white hover:bg-forest-light px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage text-forest text-xs font-bold border border-sage-dark/30 shadow-sm">
                <Leaf className="w-4 h-4 text-leaf" />
                <span>AI-Powered Home Gardening Web Platform</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-forest leading-[1.15]">
                Grow Your Own <br />
                <span className="text-leaf italic font-serif">Green World.</span>
              </h1>

              <p className="text-lg text-bark-muted leading-relaxed max-w-xl">
                The all-in-one companion for beginner and urban gardeners. From identifying diseased leaves with Gemini Vision AI to personalized planting schedules, grow fresh organic food and flowers with confidence.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/dashboard"
                  className="bg-forest hover:bg-forest-light text-white px-7 py-3.5 rounded-2xl font-bold text-base transition-all shadow-xl hover:shadow-2xl flex items-center gap-2.5"
                >
                  <span>Explore Your Garden</span>
                  <ArrowRight className="w-5 h-5 text-leaf-light" />
                </Link>
                <Link
                  to="/scanner"
                  className="bg-white hover:bg-sage/40 text-forest border-2 border-forest/20 px-6 py-3.5 rounded-2xl font-bold text-base transition-all shadow-sm flex items-center gap-2"
                >
                  <ScanLine className="w-5 h-5 text-leaf" />
                  <span>Scan a Plant Now</span>
                </Link>
              </div>

              {/* Trust badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-sage/60 max-w-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-leaf shrink-0" />
                  <span className="text-xs font-semibold text-bark">Real Gemini AI</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-leaf shrink-0" />
                  <span className="text-xs font-semibold text-bark">Supabase Database</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-leaf shrink-0" />
                  <span className="text-xs font-semibold text-bark">100% Organic Tips</span>
                </div>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] relative">
                  <img
                    src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85"
                    alt="Lush home balcony garden with organic vegetables and herbs"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
                  
                  {/* Floating AI Diagnostic Card */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-sage">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-leaf/20 flex items-center justify-center text-leaf-dark">
                        <ScanLine className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-forest">Sweet Cherry Tomato</p>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-leaf/20 text-leaf-dark">
                            94% Health
                          </span>
                        </div>
                        <p className="text-[11px] text-bark-muted truncate mt-0.5">Flowering Stage • Next harvest in 25 days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section id="features" className="py-20 bg-white border-y border-sage/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-leaf uppercase tracking-widest">Intelligent Gardening Tools</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">Everything You Need To Grow At Home</h2>
            <p className="text-bark-muted text-base leading-relaxed">
              Designed specifically for beginners, balconies, and urban homes. GrowMate eliminates guesswork through data-backed botanical science.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Link
                  key={idx}
                  to={feat.link}
                  className="group p-8 rounded-3xl bg-[#FAF9F3] border border-sage/80 hover:border-leaf/50 transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className={`w-14 h-14 rounded-2xl ${feat.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-forest group-hover:text-leaf transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-bark-muted leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                  <div className="pt-6 flex items-center gap-2 text-xs font-bold text-forest group-hover:text-leaf">
                    <span>Explore feature</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-[#FAF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-leaf uppercase tracking-widest">Simple 4-Step Journey</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">From Seed to Table</h2>
            <p className="text-bark-muted text-base">Your complete beginner guide to building a bountiful garden.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Find Ideal Plants', desc: 'Input your balcony size and sunlight hours to get personalized seed recommendations.' },
              { step: '02', title: 'Prepare Rich Living Soil', desc: 'Mix vermicompost, cocopeat, and perlite using our interactive soil assistant formulas.' },
              { step: '03', title: 'Nurture with Reminders', desc: 'Follow smart watering and organic fertilizing tasks calibrated to your plants.' },
              { step: '04', title: 'Diagnose & Harvest', desc: 'Scan plants with AI for quick diagnosis and track your harvest dates with precision.' },
            ].map((step, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white border border-sage/60 relative">
                <span className="font-serif text-4xl font-extrabold text-leaf/30 block mb-3">{step.step}</span>
                <h4 className="font-serif text-lg font-bold text-forest mb-2">{step.title}</h4>
                <p className="text-xs text-bark-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-forest text-white border-t border-forest-dark/40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-leaf flex items-center justify-center text-white">
                  <Sprout className="w-5 h-5" />
                </div>
                <span className="font-serif text-xl font-bold text-white">GrowMate</span>
              </div>
              <p className="text-xs text-sage/70 leading-relaxed">
                "Grow Your Own Green World." Empowering urban and beginner gardeners with Google Gemini AI and organic knowledge.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sage mb-3">AI Capabilities</h4>
              <ul className="space-y-2 text-xs text-sage/80">
                <li><Link to="/scanner" className="hover:text-white">AI Plant Scanner</Link></li>
                <li><Link to="/recommendations" className="hover:text-white">Personalized Plant Match</Link></li>
                <li><Link to="/chat" className="hover:text-white">Botanist Sprout Chatbot</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sage mb-3">Garden Management</h4>
              <ul className="space-y-2 text-xs text-sage/80">
                <li><Link to="/garden" className="hover:text-white">My Garden Tracker</Link></li>
                <li><Link to="/scheduler" className="hover:text-white">Smart Care Scheduler</Link></li>
                <li><Link to="/growth" className="hover:text-white">Visual Growth Timeline</Link></li>
                <li><Link to="/harvest" className="hover:text-white">Harvest Date Predictor</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sage mb-3">Project Info</h4>
              <p className="text-xs text-sage/70 leading-relaxed mb-3">
                College DDAL Full-Stack Project utilizing React, TypeScript, Tailwind CSS, Express, Supabase PostgreSQL, and Google Gemini API.
              </p>
              <Link to="/settings" className="inline-block text-xs text-leaf-light font-semibold hover:underline">
                View System Status & Database Settings →
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-sage/60 gap-4">
            <p>© {new Date().getFullYear()} GrowMate. All rights reserved.</p>
            <p>Designed with 🌿 for home gardeners everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
