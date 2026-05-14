import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Sparkles } from 'lucide-react';
import { useSimulationStore } from '../hooks/useSimulationStore';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/memory', label: 'Visualizer' },
  { href: '/threats', label: 'Threats' },
  { href: '/comparison', label: 'Comparison' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/about', label: 'About' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const darkMode = useSimulationStore((state) => state.darkMode);
  const toggleDarkMode = useSimulationStore((state) => state.toggleDarkMode);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-surface text-ink transition-colors duration-300 dark:bg-[#0f172a] dark:text-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col gap-4 rounded-[32px] border border-slate-200/80 bg-white/90 p-5 shadow-card backdrop-blur-xl dark:border-slate-700/60 dark:bg-slate-950/80"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 text-white shadow-soft">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">Honeypot Memory Allocator</p>
                  <h1 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">Secure OS Simulation Platform</h1>
                </div>
              </div>
              <button
                onClick={toggleDarkMode}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`rounded-full px-4 py-2 transition ${location.pathname === item.href ? 'bg-indigo-500 text-white shadow-soft' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300'}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
