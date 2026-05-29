import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { LayoutDashboard, DollarSign, Link as LinkIcon, ShoppingBag, Receipt, PieChart, Target, LogOut, Moon, Sun } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { supabase } from './lib/supabase';
import { useTheme } from './lib/theme';
import { CurrencyProvider, useCurrency, CURRENCIES } from './lib/currency';
import { cn } from './lib/utils';

import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Revenue from './pages/Revenue';
import Affiliate from './pages/Affiliate';
import DigitalProducts from './pages/DigitalProducts';
import Expenses from './pages/Expenses';
import Reports from './pages/Reports';
import Goals from './pages/Goals';
import Auth from './pages/Auth';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Disclaimer from './pages/Disclaimer';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import FastAIAssistant from './components/FastAIAssistant';
import InactivityLogout from './components/InactivityLogout';

import { User, Session } from '@supabase/supabase-js';

function Sidebar({ user }: { user: User | null }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency } = useCurrency();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Revenue', path: '/dashboard/revenue', icon: DollarSign },
    { name: 'Affiliate', path: '/dashboard/affiliate', icon: LinkIcon },
    { name: 'Digital Products', path: '/dashboard/products', icon: ShoppingBag },
    { name: 'Expenses', path: '/dashboard/expenses', icon: Receipt },
    { name: 'Reports', path: '/dashboard/reports', icon: PieChart },
    { name: 'Goals & Forecast', path: '/dashboard/goals', icon: Target },
  ];

  return (
    <div className="w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 transition-colors duration-200">
      <div className="p-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2 font-display">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl font-display">S</span>
          </div>
          SmartMaker
        </Link>
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      <div className="px-6 mb-4">
        <div className="relative group">
          <select
            value={currency.code}
            onChange={(e) => {
              const found = CURRENCIES.find(c => c.code === e.target.value);
              if (found) setCurrency(found);
            }}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {CURRENCIES.map(c => (
              <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-slate-600 transition-colors">
            <DollarSign className="w-3 h-3" />
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                isActive
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-semibold shadow-sm ring-1 ring-blue-500/10 dark:ring-blue-400/20"
                  : "text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-500 dark:group-hover:text-slate-400")} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold uppercase transition-colors duration-200 font-display">
              {user?.email?.charAt(0).toUpperCase() || 'D'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-200 truncate w-24 transition-colors duration-200 font-display">{user?.user_metadata?.full_name || user?.email || 'Demo User'}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200">Pro Plan</p>
            </div>
          </div>
          <button onClick={handleSignOut} className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Sign out">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardLayout({ children, user }: { children: React.ReactNode, user: User | null }) {
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex font-sans text-slate-900 dark:text-slate-50 transition-colors duration-200">
      <Sidebar user={user} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
      <FastAIAssistant />
    </div>
  );
}

// Layout wrapper for public pages (includes Footer)
function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-4 py-3 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-gray-900 dark:text-white">
            <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-sm">S</div>
            SmartMaker Hub
          </Link>
          <div className="hidden sm:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/pricing" className="hover:text-blue-500 transition-colors">Pricing</Link>
            <Link to="/about" className="hover:text-blue-500 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-blue-500 transition-colors">Contact</Link>
          </div>
          <Link to="/auth" className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
            Get Started Free
          </Link>
        </div>
      </nav>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const timeoutId = setTimeout(() => {
      if (mounted && loading) {
        console.warn('Session check timed out, defaulting to no session');
        setLoading(false);
      }
    }, 2000);

    try {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (mounted) {
          setSession(session);
          setLoading(false);
          clearTimeout(timeoutId);
        }
      }).catch(err => {
        console.error('Session check failed:', err);
        if (mounted) {
          setLoading(false);
          clearTimeout(timeoutId);
        }
      });
    } catch (err) {
      console.error('Synchronous session check failed:', err);
      if (mounted) {
        setLoading(false);
        clearTimeout(timeoutId);
      }
    }

    let subscription: { unsubscribe: () => void } | null = null;
    try {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (mounted) {
          setSession(session);
          setLoading(false);
        }
      });
      subscription = data.subscription;
    } catch (err) {
      console.warn('Failed to set up auth state change listener:', err);
    }

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-200">Loading...</div>;
  }

  return (
    <CurrencyProvider>
      <Router>
        {session && <InactivityLogout />}
        <Routes>
          {/* Public pages with navbar + footer */}
          <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
          <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/terms" element={<PublicLayout><Terms /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/privacy-policy" element={<PublicLayout><PrivacyPolicy /></PublicLayout>} />
          <Route path="/disclaimer" element={<PublicLayout><Disclaimer /></PublicLayout>} />
          {/* Auth */}
          <Route path="/auth" element={session ? <Navigate to="/dashboard" replace /> : <Auth />} />
          {/* Authenticated dashboard routes */}
          <Route path="/dashboard" element={<DashboardLayout user={session?.user}><Dashboard /></DashboardLayout>} />
          <Route path="/dashboard/revenue" element={<DashboardLayout user={session?.user}><Revenue /></DashboardLayout>} />
          <Route path="/dashboard/affiliate" element={<DashboardLayout user={session?.user}><Affiliate /></DashboardLayout>} />
          <Route path="/dashboard/products" element={<DashboardLayout user={session?.user}><DigitalProducts /></DashboardLayout>} />
          <Route path="/dashboard/expenses" element={<DashboardLayout user={session?.user}><Expenses /></DashboardLayout>} />
          <Route path="/dashboard/reports" element={<DashboardLayout user={session?.user}><Reports /></DashboardLayout>} />
          <Route path="/dashboard/goals" element={<DashboardLayout user={session?.user}><Goals /></DashboardLayout>} />
        </Routes>
      </Router>
    </CurrencyProvider>
  );
}
