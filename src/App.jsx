import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Portfolio } from './pages/Portfolio';
import { Legal } from './pages/Legal';
import { Margaret } from './pages/Margaret';
import { NotFound } from './pages/NotFound';
import { Folleto } from './pages/Folleto';
import { portfolioSectors, sectorPath } from './portfolioSectors';

const ScrollToTop = () => {
  const { pathname, state } = useLocation();
  const keepScroll = state?.keepScroll;

  useEffect(() => {
    if (!window.location.hash && !keepScroll) {
      window.scrollTo(0, 0);
    }
  }, [pathname, keepScroll]);

  return null;
};

export const AppShell = () => (
  <>
    <ScrollToTop />
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          {portfolioSectors.map((sector) => (
            <Route key={sector.slug} path={sectorPath(sector)} element={<Portfolio sector={sector} />} />
          ))}
          <Route path="/legal" element={<Legal />} />
          <Route path="/productos/margaret" element={<Margaret />} />
          <Route path="/folleto" element={<Folleto />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </>
);

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}
