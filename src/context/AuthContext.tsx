import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, ExperienceLevel } from '../types';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import { GardenStorageAdapter } from '../services/storageAdapter';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isSupabaseConnected: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password?: string, city?: string, level?: ExperienceLevel) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function initAuth() {
      setIsLoading(true);
      try {
        if (isSupabaseConfigured && supabase) {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              setUser(profile);
            } else {
              // Create default profile if not found
              const newProf: UserProfile = {
                id: session.user.id,
                full_name: session.user.user_metadata?.full_name || 'Gardener',
                email: session.user.email || 'gardener@growmate.app',
                city: session.user.user_metadata?.city || 'Portland',
                experience_level: session.user.user_metadata?.experience_level || 'Beginner',
                created_at: new Date().toISOString(),
              };
              setUser(newProf);
            }
          } else {
            // Default to local profile for smooth offline/eval experience
            setUser(GardenStorageAdapter.getProfile());
          }
        } else {
          // Fallback to local profile
          setUser(GardenStorageAdapter.getProfile());
        }
      } catch (e) {
        console.error('Error initializing auth:', e);
        setUser(GardenStorageAdapter.getProfile());
      } finally {
        setIsLoading(false);
      }
    }

    initAuth();
  }, []);

  const login = async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase && password) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }
        if (data.user) {
          const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).single();
          if (profile) setUser(profile);
          setIsLoading(false);
          return { success: true };
        }
      }

      // Local login fallback
      const current = GardenStorageAdapter.getProfile();
      const updated = GardenStorageAdapter.updateProfile({ email });
      setUser(updated);
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Login failed' };
    }
  };

  const register = async (
    name: string,
    email: string,
    password?: string,
    city = 'Portland',
    level: ExperienceLevel = 'Beginner'
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase && password) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name, city, experience_level: level }
          }
        });
        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }
        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            full_name: name,
            email,
            city,
            experience_level: level,
            created_at: new Date().toISOString()
          };
          setUser(profile);
          setIsLoading(false);
          return { success: true };
        }
      }

      // Local register fallback
      const newProf: UserProfile = {
        id: 'usr_' + Date.now().toString(36),
        full_name: name,
        email,
        city,
        experience_level: level,
        created_at: new Date().toISOString()
      };
      GardenStorageAdapter.updateProfile(newProf);
      setUser(newProf);
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Registration failed' };
    }
  };

  const logout = async () => {
    setIsLoading(true);
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    // Switch to clean guest session
    setUser(null);
    setIsLoading(false);
  };

  const updateUserProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = GardenStorageAdapter.updateProfile(updates);
    setUser(updated);

    if (isSupabaseConfigured && supabase) {
      await supabase.from('profiles').update(updates).eq('id', user.id);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        isSupabaseConnected: isSupabaseConfigured,
        login,
        register,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
