import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { 
  Sprout, 
  Mail, 
  Lock, 
  User, 
  MapPin, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ExperienceLevel } from '../types';

export const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('Portland');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('Beginner');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, register, isAuthenticated, isSupabaseConnected } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validation
    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (isRegister && !name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isRegister) {
        const res = await register(name, email, password, city, experienceLevel);
        if (!res.success) {
          setErrorMessage(res.error || 'Failed to create account.');
          error('Registration Failed', res.error);
        } else {
          success('Welcome to GrowMate! 🌱', 'Your gardening journal is ready.');
          navigate('/dashboard');
        }
      } else {
        const res = await login(email, password);
        if (!res.success) {
          setErrorMessage(res.error || 'Invalid email or password.');
          error('Login Failed', res.error);
        } else {
          success('Welcome Back!', 'Ready to check on your plants.');
          navigate('/dashboard');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);
    try {
      await login('elena.gardener@growmate.app', 'demo123456');
      success('Logged In as Demo Gardener', 'Exploring GrowMate with pre-loaded garden plants.');
      navigate('/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F3] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-forest flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
            <Sprout className="w-7 h-7 text-leaf-light" />
          </div>
          <span className="font-serif text-3xl font-bold tracking-tight text-forest">GrowMate</span>
        </Link>
        <p className="mt-2 text-sm text-bark-muted">
          {isRegister ? 'Begin your journey to grow fresh green plants at home' : 'Welcome back to your personal green sanctuary'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl border border-sage/80 rounded-3xl relative">
          {/* Mode Switch Tabs */}
          <div className="flex rounded-xl bg-sage/40 p-1 mb-6">
            <button
              type="button"
              onClick={() => { setIsRegister(false); setErrorMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                !isRegister ? 'bg-forest text-white shadow-sm' : 'text-bark hover:text-forest'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsRegister(true); setErrorMessage(''); }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                isRegister ? 'bg-forest text-white shadow-sm' : 'text-bark hover:text-forest'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-bark-muted absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Alex Johnson"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf focus:border-transparent text-sm bg-cream/30 text-bark"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-bark-muted absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf focus:border-transparent text-sm bg-cream/30 text-bark"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-bark-muted absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf focus:border-transparent text-sm bg-cream/30 text-bark"
                />
              </div>
            </div>

            {isRegister && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                    City / Climate
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-bark-muted absolute left-3 top-3.5" />
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Chicago"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-bark uppercase tracking-wider mb-1.5">
                    Experience
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                    className="w-full px-3 py-2.5 rounded-xl border border-sage/80 focus:outline-none focus:ring-2 focus:ring-leaf text-xs bg-cream/30 text-bark font-medium"
                  >
                    <option value="Beginner">Beginner (1st Year)</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Expert">Expert Green Thumb</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-forest hover:bg-forest-light text-white py-3 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Processing...</span>
              ) : isRegister ? (
                <>
                  <span>Create Free Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Sign In to Garden</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Option */}
          <div className="mt-6 pt-6 border-t border-sage/60">
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={isSubmitting}
              className="w-full bg-sage/60 hover:bg-sage text-forest py-2.5 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2 border border-sage-dark/30"
            >
              <Sparkles className="w-4 h-4 text-leaf" />
              <span>Continue as Demo Gardener (Instant Access)</span>
            </button>
          </div>

          {/* Database connection footer badge */}
          <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-bark-muted">
            <Database className="w-3.5 h-3.5 text-leaf" />
            <span>
              {isSupabaseConnected 
                ? 'Backed by Supabase Auth & PostgreSQL RLS' 
                : 'Local Secure Storage Active (Supabase ready)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
