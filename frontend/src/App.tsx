import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { MemoryPage } from './pages/MemoryPage';
import { ThreatPage } from './pages/ThreatPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AboutPage } from './pages/AboutPage';

function App() {
  const location = useLocation();

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={<PageTransition><LandingPage /></PageTransition>}
          />
          <Route
            path="/dashboard"
            element={<PageTransition><DashboardPage /></PageTransition>}
          />
          <Route
            path="/memory"
            element={<PageTransition><MemoryPage /></PageTransition>}
          />
          <Route
            path="/threats"
            element={<PageTransition><ThreatPage /></PageTransition>}
          />
          <Route
            path="/comparison"
            element={<PageTransition><ComparisonPage /></PageTransition>}
          />
          <Route
            path="/analytics"
            element={<PageTransition><AnalyticsPage /></PageTransition>}
          />
          <Route
            path="/about"
            element={<PageTransition><AboutPage /></PageTransition>}
          />
        </Routes>
      </AnimatePresence>
    </AppShell>
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="min-h-[calc(100vh-96px)] px-4 py-6 md:px-8"
    >
      {children}
    </motion.div>
  );
}

export default App;
